/**
 * Draws the coder's portrait for the chat button: at rest, blinking, smiling, and one waving hand.
 * Needs Chrome: `npx playwright install chromium`, or give its path in CHROME.
 *   node scripts/generate-chat-host.mjs
 */
import { writeFileSync } from "node:fs";
import { build } from "esbuild";
import { chromium } from "playwright";

const [W, H, Z] = [88, 96, 3];
const { outputFiles } = await build({ entryPoints: ["src/lib/motion/coder-figure.ts"], bundle: true, write: false, format: "iife", globalName: "figure" });
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const page = await browser.newPage();
await page.addScriptTag({ content: outputFiles[0].text });
const url = await page.evaluate(
  ([w, h, z]) => {
    const canvas = document.createElement("canvas");
    canvas.width = w * z * 4;
    canvas.height = h * z;
    const c = canvas.getContext("2d");
    const rest = { near: 0, far: 0, back: 0.45, cheer: 0, blink: false, glow: 0 };
    const at = (i, draw) => {
      c.save();
      c.beginPath();
      c.rect(i * w * z, 0, w * z, h * z);
      c.clip();
      c.translate(i * w * z, 0);
      c.scale(z, z);
      c.lineCap = "round";
      c.lineJoin = "round";
      draw();
      c.restore();
    };
    [rest, { ...rest, blink: true }, { ...rest, cheer: 0.6 }].forEach((pose, i) =>
      at(i, () => {
        c.translate(w * 0.555, h * 2.72);
        c.scale(318, 318);
        figure.bust(c, pose);
      })
    );
    at(3, () => {
      c.translate(w / 2, h * 0.42);
      c.scale(318, 318);
      figure.wave(c);
    });
    return canvas.toDataURL("image/webp", 0.92);
  },
  [W, H, Z]
);
await browser.close();
writeFileSync("public/stage/chat-host.webp", Buffer.from(url.split(",")[1], "base64"));
