import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

function loadPlaywright() {
  const candidates = [
    "playwright",
    "C:\\Users\\mu875\\.gemini\\config\\plugins\\enterprise-sdlc-studio\\scripts\\node_modules\\playwright",
  ];
  for (const id of candidates) {
    try {
      return require(id);
    } catch {
      // try next
    }
  }
  throw new Error("Playwright package could not be resolved for asset generation.");
}

function findChromeExecutable() {
  const candidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  return candidates.find((p) => fs.existsSync(p));
}

function buildIcoFromPngs(entries) {
  // entries: Array<{ size: number, data: Buffer }>
  const count = entries.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  let offset = headerSize + dirEntrySize * count;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type = ICO
  header.writeUInt16LE(count, 4);

  const dirBuffers = [];
  const dataBuffers = [];

  for (const entry of entries) {
    const dir = Buffer.alloc(dirEntrySize);
    dir.writeUInt8(entry.size >= 256 ? 0 : entry.size, 0); // width
    dir.writeUInt8(entry.size >= 256 ? 0 : entry.size, 1); // height
    dir.writeUInt8(0, 2); // color palette
    dir.writeUInt8(0, 3); // reserved
    dir.writeUInt16LE(1, 4); // color planes
    dir.writeUInt16LE(32, 6); // bits per pixel
    dir.writeUInt32LE(entry.data.length, 8);
    dir.writeUInt32LE(offset, 12);

    dirBuffers.push(dir);
    dataBuffers.push(entry.data);
    offset += entry.data.length;
  }

  return Buffer.concat([header, ...dirBuffers, ...dataBuffers]);
}

async function main() {
  const rootDir = process.cwd();
  const publicDir = path.join(rootDir, "public");
  const srcPortraitPath = path.join(publicDir, "images", "ezhilarasan-portrait.jpg");
  if (!fs.existsSync(srcPortraitPath)) {
    throw new Error(`Missing portrait asset: ${srcPortraitPath}`);
  }

  const portraitBase64 = fs.readFileSync(srcPortraitPath).toString("base64");
  const portraitDataUrl = `data:image/jpeg;base64,${portraitBase64}`;

  const { chromium } = loadPlaywright();
  const executablePath = findChromeExecutable();
  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
  });

  try {
    const page = await browser.newPage();

    // Helper: render rounded portrait PNG of any size in canvas
    const renderCircularPortrait = async (size, { solidBackdrop = false } = {}) => {
      const dataUrl = await page.evaluate(
        async ({ imgSrc, sizePx, useBackdrop }) => {
          const img = new Image();
          img.src = imgSrc;
          await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
          });

          const canvas = document.createElement("canvas");
          canvas.width = sizePx;
          canvas.height = sizePx;
          const ctx = canvas.getContext("2d");
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";

          if (useBackdrop) {
            ctx.fillStyle = "#02040a";
            ctx.fillRect(0, 0, sizePx, sizePx);
          } else {
            ctx.clearRect(0, 0, sizePx, sizePx);
          }

          const pad = useBackdrop ? Math.round(sizePx * 0.08) : Math.max(1, Math.round(sizePx * 0.03));
          const ringWidth = Math.max(1.5, sizePx * 0.045);
          const cx = sizePx / 2;
          const cy = sizePx / 2;
          const outerRadius = sizePx / 2 - pad;
          const innerRadius = Math.max(4, outerRadius - ringWidth * 0.72);

          // Gradient ring
          const grad = ctx.createLinearGradient(0, sizePx, sizePx, 0);
          grad.addColorStop(0, "#7c3aed");
          grad.addColorStop(0.55, "#d946ef");
          grad.addColorStop(1, "#06b6d4");

          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, outerRadius, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.restore();

          // Dark hairline separator
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, innerRadius + Math.max(0.8, sizePx * 0.015), 0, Math.PI * 2);
          ctx.fillStyle = "#02040a";
          ctx.fill();
          ctx.restore();

          // Clipped portrait centered tightly on face/upper shoulders
          const minSide = Math.min(img.naturalWidth, img.naturalHeight);
          const cropSize = minSide * 0.68;
          const sx = Math.max(0, Math.min(img.naturalWidth - cropSize, img.naturalWidth * 0.47 - cropSize / 2));
          const sy = Math.max(0, Math.min(img.naturalHeight - cropSize, img.naturalHeight * 0.42 - cropSize / 2));

          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, innerRadius, 0, Math.PI * 2);
          ctx.closePath();
          ctx.clip();
          ctx.drawImage(
            img,
            sx,
            sy,
            cropSize,
            cropSize,
            cx - innerRadius,
            cy - innerRadius,
            innerRadius * 2,
            innerRadius * 2
          );
          ctx.restore();

          return canvas.toDataURL("image/png");
        },
        { imgSrc: portraitDataUrl, sizePx: size, useBackdrop: solidBackdrop }
      );
      const base64 = dataUrl.replace(/^data:image\/png;base64,/, "");
      return Buffer.from(base64, "base64");
    };

    const buf16 = await renderCircularPortrait(16);
    const buf32 = await renderCircularPortrait(32);
    const buf48 = await renderCircularPortrait(48);
    const buf96 = await renderCircularPortrait(96);
    const buf192 = await renderCircularPortrait(192);
    const buf512 = await renderCircularPortrait(512);
    const bufApple = await renderCircularPortrait(180, { solidBackdrop: true });

    fs.writeFileSync(path.join(publicDir, "icon-48.png"), buf48);
    fs.writeFileSync(path.join(publicDir, "icon-96.png"), buf96);
    fs.writeFileSync(path.join(publicDir, "icon-192.png"), buf192);
    fs.writeFileSync(path.join(publicDir, "icon-512.png"), buf512);
    fs.writeFileSync(path.join(publicDir, "logo-ezhil.png"), buf512);
    fs.writeFileSync(path.join(publicDir, "apple-touch-icon.png"), bufApple);

    const icoBuf = buildIcoFromPngs([
      { size: 16, data: buf16 },
      { size: 32, data: buf32 },
      { size: 48, data: buf48 },
    ]);
    fs.writeFileSync(path.join(publicDir, "favicon.ico"), icoBuf);

    // Self-contained scalable SVG embedding cropped square portrait inside circular clipPath
    const renderCroppedSquare = async (sizePx) =>
      page.evaluate(
        async ({ imgSrc, sz }) => {
          const img = new Image();
          img.src = imgSrc;
          await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
          });
          const canvas = document.createElement("canvas");
          canvas.width = sz;
          canvas.height = sz;
          const ctx = canvas.getContext("2d");
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          const minSide = Math.min(img.naturalWidth, img.naturalHeight);
          const cropSize = minSide * 0.68;
          const sx = Math.max(0, Math.min(img.naturalWidth - cropSize, img.naturalWidth * 0.47 - cropSize / 2));
          const sy = Math.max(0, Math.min(img.naturalHeight - cropSize, img.naturalHeight * 0.42 - cropSize / 2));
          ctx.drawImage(img, sx, sy, cropSize, cropSize, 0, 0, sz, sz);
          return canvas.toDataURL("image/png");
        },
        { imgSrc: portraitDataUrl, sz: sizePx }
      );

    const croppedSquare192 = await renderCroppedSquare(192);
    const croppedSquare384 = await renderCroppedSquare(384);

    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192" width="192" height="192">
  <defs>
    <linearGradient id="ringGrad" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#7c3aed"/>
      <stop offset="55%" stop-color="#d946ef"/>
      <stop offset="100%" stop-color="#06b6d4"/>
    </linearGradient>
    <clipPath id="circleClip">
      <circle cx="96" cy="96" r="84"/>
    </clipPath>
  </defs>
  <circle cx="96" cy="96" r="92" fill="url(#ringGrad)"/>
  <circle cx="96" cy="96" r="86.5" fill="#02040a"/>
  <image href="${croppedSquare192}" x="12" y="12" width="168" height="168" clip-path="url(#circleClip)" preserveAspectRatio="xMidYMid slice"/>
</svg>\n`;
    fs.writeFileSync(path.join(publicDir, "icon.svg"), svgContent, "utf-8");

    // Generate 1200x630 Open Graph / Twitter share card
    await page.setViewportSize({ width: 1200, height: 630 });
    await page.setContent(`<!doctype html>
<html>
<head>
<meta charset="utf-8"/>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    background: #02040a;
    color: #f8fafc;
    font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    padding: 56px 68px;
  }
  .grid {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px);
    background-size: 28px 28px;
    opacity: 0.35;
  }
  .glow1 {
    position: absolute;
    width: 520px;
    height: 520px;
    border-radius: 9999px;
    background: rgba(124, 58, 237, 0.24);
    filter: blur(110px);
    top: -120px;
    left: -80px;
  }
  .glow2 {
    position: absolute;
    width: 480px;
    height: 480px;
    border-radius: 9999px;
    background: rgba(6, 182, 212, 0.18);
    filter: blur(110px);
    bottom: -140px;
    right: -60px;
  }
  .card {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 32px;
    background: rgba(10, 15, 30, 0.72);
    display: flex;
    align-items: center;
    gap: 54px;
    padding: 52px 58px;
  }
  .avatar-wrap {
    position: relative;
    width: 268px;
    height: 268px;
    border-radius: 9999px;
    padding: 6px;
    background: linear-gradient(135deg, #7c3aed, #d946ef, #06b6d4);
    box-shadow: 0 24px 64px rgba(124, 58, 237, 0.35);
    flex-shrink: 0;
  }
  .avatar-inner {
    width: 100%;
    height: 100%;
    border-radius: 9999px;
    overflow: hidden;
    background: #02040a;
    border: 4px solid #02040a;
  }
  .avatar-inner img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    width: fit-content;
    padding: 8px 18px;
    border-radius: 9999px;
    border: 1px solid rgba(139, 92, 246, 0.35);
    background: rgba(139, 92, 246, 0.14);
    color: #c4b5fd;
    font-size: 17px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .dot {
    width: 9px;
    height: 9px;
    border-radius: 9999px;
    background: #34d399;
  }
  h1 {
    font-size: 56px;
    font-weight: 900;
    line-height: 1.08;
    letter-spacing: -0.02em;
    color: #ffffff;
  }
  .grad {
    background: linear-gradient(90deg, #a78bfa, #f0abfc, #22d3ee);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .subtitle {
    font-size: 25px;
    font-weight: 600;
    color: #cbd5e1;
    line-height: 1.35;
  }
  .desc {
    font-size: 19px;
    color: #94a3b8;
    line-height: 1.48;
  }
  .pills {
    display: flex;
    flex-wrap: nowrap;
    gap: 8px;
    margin-top: 6px;
  }
  .pill {
    padding: 7px 14px;
    border-radius: 9999px;
    border: 1px solid rgba(255,255,255,0.12);
    background: rgba(255,255,255,0.05);
    color: #e2e8f0;
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
  }
</style>
</head>
<body>
  <div class="grid"></div>
  <div class="glow1"></div>
  <div class="glow2"></div>
  <div class="card">
    <div class="avatar-wrap">
      <div class="avatar-inner">
        <img src="${croppedSquare384}" alt="Ezhilarasan M" />
      </div>
    </div>
    <div class="content">
      <div class="badge"><span class="dot"></span> ezhil.tech · Tamil Nadu, India</div>
      <h1>Ezhilarasan M <span class="grad">(Ezhil)</span></h1>
      <div class="subtitle">Full-Stack, Cloud &amp; Applied AI Engineer</div>
      <div class="desc">B.E. CSE (&apos;28, RIT) · AJ Solutions Intern · 1st Prize Project Expo · 5+ Live Production Platforms</div>
      <div class="pills">
        <span class="pill">Next.js 16 &amp; React 19</span>
        <span class="pill">Firebase &amp; PostgreSQL</span>
        <span class="pill">Applied AI &amp; Edge Vision</span>
        <span class="pill">System Design</span>
      </div>
    </div>
  </div>
</body>
</html>`);
    await page.screenshot({ path: path.join(publicDir, "og-image.png"), type: "png" });

    console.log("Generated rounded favicon suite, logo-ezhil.png, icon.svg, and og-image.png cleanly.");
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
