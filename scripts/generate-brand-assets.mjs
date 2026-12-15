import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import sharp from "sharp";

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
      // try next candidate
    }
  }
  throw new Error("Playwright package could not be resolved for OG card generation.");
}

function findChromeExecutable() {
  const candidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  return candidates.find((p) => fs.existsSync(p));
}

/**
 * Assemble a standards-compliant multi-resolution Windows ICO container from PNG buffers.
 * Entries should be sorted ascending by size and contain PNGs >= 48px (avoiding 16x16 blur).
 */
function buildIcoFromPngs(entries) {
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
    dir.writeUInt8(entry.size >= 256 ? 0 : entry.size, 0);
    dir.writeUInt8(entry.size >= 256 ? 0 : entry.size, 1);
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

/**
 * Tune subtle unsharp masking per target icon dimension so small favicon sizes
 * preserve eye, hair, and contour crispness without haloing.
 */
function sharpenOptionsForSize(sizePx) {
  if (sizePx <= 48) return { sigma: 0.72, m1: 0.45, m2: 1.35 };
  if (sizePx <= 96) return { sigma: 0.62, m1: 0.35, m2: 1.05 };
  if (sizePx <= 192) return { sigma: 0.52, m1: 0.25, m2: 0.8 };
  return { sigma: 0.42, m1: 0.2, m2: 0.6 };
}

/**
 * Resize the tight square face crop cleanly with Lanczos3 and calibrated sharpening.
 */
async function resizePortraitSquare(croppedMasterBuf, sizePx) {
  return sharp(croppedMasterBuf)
    .resize(sizePx, sizePx, {
      kernel: sharp.kernel.lanczos3,
      fastShrinkOnLoad: false,
    })
    .sharpen(sharpenOptionsForSize(sizePx))
    .ensureAlpha()
    .png({ compressionLevel: 9, adaptiveFiltering: true, palette: false })
    .toBuffer();
}

/**
 * Produce a crisp full-bleed circular transparent PNG (0px outer margin) so Google Search's
 * own circular badge does not double-shrink the portrait.
 */
async function renderFullBleedCircle(croppedMasterBuf, sizePx) {
  const squarePng = await resizePortraitSquare(croppedMasterBuf, sizePx);
  const r = sizePx / 2;
  const maskSvg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${sizePx}" height="${sizePx}" viewBox="0 0 ${sizePx} ${sizePx}">` +
      `<circle cx="${r}" cy="${r}" r="${r}" fill="#ffffff"/>` +
      `</svg>`
  );

  return sharp(squarePng)
    .composite([{ input: maskSvg, blend: "dest-in" }])
    .png({ compressionLevel: 9, adaptiveFiltering: true, palette: false })
    .toBuffer();
}

/**
 * Produce an on-site circular avatar with a sleek gradient halo for Navbar/Footer UI.
 */
async function renderRingedAvatar(croppedMasterBuf, sizePx) {
  const cx = sizePx / 2;
  const cy = sizePx / 2;
  const outerR = sizePx / 2;
  const ringThickness = Math.max(2, Math.round(sizePx * 0.045));
  const innerR = outerR - ringThickness;
  const innerSize = Math.round(innerR * 2);

  const portraitInner = await resizePortraitSquare(croppedMasterBuf, innerSize);
  const innerCircleMask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${innerSize}" height="${innerSize}">` +
      `<circle cx="${innerSize / 2}" cy="${innerSize / 2}" r="${innerSize / 2}" fill="#ffffff"/>` +
      `</svg>`
  );
  const clippedPortrait = await sharp(portraitInner)
    .composite([{ input: innerCircleMask, blend: "dest-in" }])
    .png({ compressionLevel: 9, palette: false })
    .toBuffer();

  const ringFrameSvg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${sizePx}" height="${sizePx}" viewBox="0 0 ${sizePx} ${sizePx}">` +
      `<defs>` +
      `<linearGradient id="ringGrad" x1="0%" y1="100%" x2="100%" y2="0%">` +
      `<stop offset="0%" stop-color="#7c3aed"/>` +
      `<stop offset="55%" stop-color="#d946ef"/>` +
      `<stop offset="100%" stop-color="#06b6d4"/>` +
      `</linearGradient>` +
      `</defs>` +
      `<circle cx="${cx}" cy="${cy}" r="${outerR}" fill="url(#ringGrad)"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${innerR + Math.max(1, Math.round(sizePx * 0.012))}" fill="#02040a"/>` +
      `</svg>`
  );

  const offset = Math.round((sizePx - innerSize) / 2);
  return sharp(ringFrameSvg)
    .composite([{ input: clippedPortrait, left: offset, top: offset }])
    .png({ compressionLevel: 9, adaptiveFiltering: true, palette: false })
    .toBuffer();
}

async function main() {
  const rootDir = process.cwd();
  const publicDir = path.join(rootDir, "public");
  const primaryPhoto = path.join(publicDir, "photo.jpg");
  const fallbackPhoto = path.join(publicDir, "images", "ezhilarasan-portrait.jpg");
  const srcPortraitPath = fs.existsSync(primaryPhoto) ? primaryPhoto : fallbackPhoto;

  if (!fs.existsSync(srcPortraitPath)) {
    throw new Error(`Missing portrait asset: ${srcPortraitPath}`);
  }

  const meta = await sharp(srcPortraitPath).metadata();
  const imgW = meta.width ?? 1024;
  const imgH = meta.height ?? 1024;
  const minSide = Math.min(imgW, imgH);

  // Tight face-and-upper-shoulders crop (~56% of source) so small 48px-96px favicons keep
  // maximum facial resolution without losing ears or upper hair.
  const cropSize = Math.round(minSide * 0.56);
  const centerX = Math.round(imgW * 0.465);
  const centerY = Math.round(imgH * 0.405);
  const left = Math.max(0, Math.min(imgW - cropSize, Math.round(centerX - cropSize / 2)));
  const top = Math.max(0, Math.min(imgH - cropSize, Math.round(centerY - cropSize / 2)));

  const croppedMasterBuf = await sharp(srcPortraitPath)
    .extract({ left, top, width: cropSize, height: cropSize })
    .png({ compressionLevel: 0 })
    .toBuffer();

  // Generate crisp full-bleed circular favicons & Google Search icons (48px multiples)
  const [buf48, buf96, buf144, buf192, buf256, buf512, bufSquare180, bufSquare384, bufRinged256] =
    await Promise.all([
      renderFullBleedCircle(croppedMasterBuf, 48),
      renderFullBleedCircle(croppedMasterBuf, 96),
      renderFullBleedCircle(croppedMasterBuf, 144),
      renderFullBleedCircle(croppedMasterBuf, 192),
      renderFullBleedCircle(croppedMasterBuf, 256),
      renderFullBleedCircle(croppedMasterBuf, 512),
      // Apple touch icon: full-bleed opaque 180x180 portrait (iOS applies squircle mask)
      sharp(await resizePortraitSquare(croppedMasterBuf, 180))
        .flatten({ background: "#02040a" })
        .png({ compressionLevel: 9, adaptiveFiltering: true, palette: false })
        .toBuffer(),
      resizePortraitSquare(croppedMasterBuf, 384),
      renderRingedAvatar(croppedMasterBuf, 256),
    ]);

  fs.writeFileSync(path.join(publicDir, "icon-48.png"), buf48);
  fs.writeFileSync(path.join(publicDir, "icon-96.png"), buf96);
  fs.writeFileSync(path.join(publicDir, "icon-144.png"), buf144);
  fs.writeFileSync(path.join(publicDir, "icon-192.png"), buf192);
  fs.writeFileSync(path.join(publicDir, "icon-512.png"), buf512);
  fs.writeFileSync(path.join(publicDir, "logo-ezhil.png"), buf512);
  fs.writeFileSync(path.join(publicDir, "avatar-ring.png"), bufRinged256);
  fs.writeFileSync(path.join(publicDir, "apple-touch-icon.png"), bufSquare180);

  // Google Search Central advises multiples of 48px and avoiding 16x16 favicons.
  const icoBuf = buildIcoFromPngs([
    { size: 48, data: buf48 },
    { size: 96, data: buf96 },
    { size: 144, data: buf144 },
    { size: 256, data: buf256 },
  ]);
  fs.writeFileSync(path.join(publicDir, "favicon.ico"), icoBuf);

  // High-detail SVG favicon embedding lossless 384x384 Lanczos portrait cleanly
  const svgPortraitDataUrl = `data:image/png;base64,${bufSquare384.toString("base64")}`;
  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 384" width="384" height="384">
  <defs>
    <clipPath id="circleClip">
      <circle cx="192" cy="192" r="192"/>
    </clipPath>
  </defs>
  <image href="${svgPortraitDataUrl}" x="0" y="0" width="384" height="384" clip-path="url(#circleClip)" preserveAspectRatio="xMidYMid slice"/>
</svg>\n`;
  fs.writeFileSync(path.join(publicDir, "icon.svg"), svgContent, "utf-8");

  // Generate 1200x630 Open Graph / Twitter share card embedding the sharp 384px portrait
  const { chromium } = loadPlaywright();
  const executablePath = findChromeExecutable();
  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
  });

  try {
    const page = await browser.newPage();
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
        <img src="${svgPortraitDataUrl}" alt="Ezhilarasan M" />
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

    console.log(
      "Generated Lanczos3 sharp favicon suite (48/96/144/192/512), 48-256 favicon.ico, apple-touch-icon.png, avatar-ring.png, logo-ezhil.png, icon.svg, and og-image.png cleanly."
    );
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
