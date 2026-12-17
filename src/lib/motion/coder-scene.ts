import { clamp } from "./env";
import { DESK, coder, dot, shape, stroke, type Ctx, type P, type Pose } from "./coder-figure";

/**
 * The theme change. A coder at his desk edits one word and types three lines, and the
 * sky outside obeys each of them: the moon sets, the sun rises (or the other way
 * round), and "deploy" brings in the new theme. Everything is drawn from the time
 * `t`, so any moment can be redrawn exactly.
 */

type RGB = [number, number, number];

/** Moments of the scene, in ms. */
export const ENTER = 420;
export const DEPLOY = 1830;
export const SWAP = 1960;
export const LEAVE = 2720;
export const END = 3420;

/** What is typed for each theme: the old word, the new word, and the three lines. */
export const SCRIPT = {
  light: { from: "dark", to: "light", lines: ["moon.set();", "sun.rise();", "deploy(theme);"] },
  dark: { from: "light", to: "dark", lines: ["sun.set();", "moon.rise();", "deploy(theme);"] },
};
const LINES_AT = [830, 1150, 1470];
const PER_KEY = 23;
/** When a finished line reaches the sky. */
const SET_AT = LINES_AT[0] + 12 * PER_KEY + 130;
const RISE_AT = LINES_AT[1] + 12 * PER_KEY + 130;

const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const ease = (t: number) => t * t * (3 - 2 * t);
const out = (t: number) => 1 - Math.pow(1 - t, 3);
/** Arrives with a small overshoot. */
const spring = (t: number) => 1 + 2.1 * Math.pow(t - 1, 3) + 1.1 * Math.pow(t - 1, 2);
const span = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const rgb = (hex: string): RGB => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as RGB;
const blend = (a: string, b: string, k: number) => {
  const [x, y] = [rgb(a), rgb(b)];
  return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], k))).join(",")})`;
};
const chance = (n: number) => {
  const v = Math.sin(n * 91.7 + 3.1) * 43758.5453;
  return v - Math.floor(v);
};

/* ---------- sky pieces ---------- */

function sun(c: Ctx, x: number, y: number, r: number, turn: number) {
  c.save();
  c.translate(x, y);
  const halo = c.createRadialGradient(0, 0, r * 0.5, 0, 0, r * 3.1);
  halo.addColorStop(0, "rgba(255,243,190,.72)");
  halo.addColorStop(0.35, "rgba(255,240,190,.30)");
  halo.addColorStop(1, "rgba(255,244,205,0)");
  c.fillStyle = halo;
  c.fillRect(-r * 3.1, -r * 3.1, r * 6.2, r * 6.2);
  c.scale(r, r);
  c.save();
  c.rotate(turn);
  for (let k = 0; k < 12; k++) {
    c.save();
    c.rotate((k * Math.PI) / 6);
    const long = k % 2 === 0;
    const tip = long ? 1.5 : 1.34;
    const g = c.createLinearGradient(0, -1.08, 0, -tip);
    g.addColorStop(0, "#ffc65c");
    g.addColorStop(1, "#ffe9a8");
    c.beginPath();
    c.roundRect(-0.055, -tip, 0.11, tip - 1.1, 0.055);
    c.fillStyle = g;
    c.fill();
    c.restore();
  }
  c.restore();
  c.beginPath();
  c.arc(0, 0, 0.98, 0, 7);
  c.fillStyle = "rgba(255,238,178,.55)";
  c.fill();
  const g = c.createRadialGradient(-0.3, -0.34, 0.04, 0, 0, 0.9);
  g.addColorStop(0, "#fffdf0");
  g.addColorStop(0.45, "#ffe08a");
  g.addColorStop(1, "#ffb14f");
  c.beginPath();
  c.arc(0, 0, 0.86, 0, 7);
  c.fillStyle = g;
  c.fill();
  c.restore();
}

/** Two circles; the crescent runs between the points where they cross. */
const MOON = (() => {
  const r1 = 1.06;
  const r2 = 0.88;
  const x = 0.46;
  const y = -0.12;
  const d = Math.hypot(x, y);
  const along = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
  const half = Math.sqrt(r1 * r1 - along * along);
  const at = (s: number): P => [(x * along) / d - (s * y * half) / d, (y * along) / d + (s * x * half) / d];
  const [p, q] = [at(-1), at(1)];
  return { r1, r2, x, y, a: Math.atan2(p[1], p[0]), b: Math.atan2(q[1], q[0]), c: Math.atan2(p[1] - y, p[0] - x), d: Math.atan2(q[1] - y, q[0] - x) };
})();

function moon(c: Ctx, x: number, y: number, r: number, tilt: number) {
  c.save();
  c.translate(x, y);
  const halo = c.createRadialGradient(0, 0, r * 0.4, 0, 0, r * 2.9);
  halo.addColorStop(0, "rgba(214,220,255,.46)");
  halo.addColorStop(0.4, "rgba(170,180,255,.16)");
  halo.addColorStop(1, "rgba(160,170,255,0)");
  c.fillStyle = halo;
  c.fillRect(-r * 2.9, -r * 2.9, r * 5.8, r * 5.8);
  c.scale(r, r);
  c.rotate(tilt);
  const crescent = () => {
    c.beginPath();
    c.arc(0, 0, MOON.r1, MOON.a, MOON.b, true);
    c.arc(MOON.x, MOON.y, MOON.r2, MOON.d, MOON.c, false);
    c.closePath();
  };
  const g = c.createLinearGradient(-1, -0.8, 0.4, 0.9);
  g.addColorStop(0, "#fffdf2");
  g.addColorStop(0.55, "#ece6fb");
  g.addColorStop(1, "#b9b2e0");
  crescent();
  c.fillStyle = g;
  c.fill();
  c.save();
  crescent();
  c.clip();
  for (const [a, b, s] of [[-0.72, -0.2, 0.15], [-0.6, 0.34, 0.11], [-0.28, 0.76, 0.13], [-0.52, -0.62, 0.08], [-0.85, 0.12, 0.06]]) {
    dot(c, a, b, s, "rgba(140,132,196,.42)");
    dot(c, a + s * 0.18, b + s * 0.2, s * 0.8, "rgba(236,232,252,.65)");
  }
  c.restore();
  crescent();
  c.lineWidth = 0.025;
  c.strokeStyle = "rgba(150,140,205,.8)";
  c.stroke();
  c.restore();
}

function cloud(c: Ctx, x: number, y: number, r: number) {
  const puff = (dy: number, fill: string) => {
    c.beginPath();
    for (const [a, b, s] of [[-1.15, 0.12, 0.52], [-0.45, -0.3, 0.72], [0.42, -0.16, 0.62], [1.12, 0.16, 0.46]]) {
      c.moveTo(x + a * r + s * r, y + (b + dy) * r);
      c.arc(x + a * r, y + (b + dy) * r, s * r, 0, 7);
    }
    c.rect(x - 1.15 * r, y + (0.1 + dy) * r, 2.27 * r, 0.54 * r);
    c.fillStyle = fill;
    c.fill();
  };
  puff(0.1, "#d3cdf6");
  puff(0, "#ffffff");
}

/** A small four-pointed sparkle. */
function sparkle(c: Ctx, x: number, y: number, r: number) {
  c.beginPath();
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    c[i ? "lineTo" : "moveTo"](x + Math.sin(a) * r, y - Math.cos(a) * r);
    c.quadraticCurveTo(x, y, x + Math.sin(a + Math.PI / 2) * r, y - Math.cos(a + Math.PI / 2) * r);
  }
  c.fillStyle = "#fff4d2";
  c.fill();
}

/* ---------- the editor ---------- */

type Ink = "kw" | "name" | "str" | "fn" | "pun" | "com";
const INKS: Record<Ink, [string, string]> = {
  kw: ["#c9a7ff", "#6b35d8"],
  name: ["#9fd3ff", "#1c68b4"],
  str: ["#ffd08a", "#a85400"],
  fn: ["#8ff0c8", "#0b7551"],
  pun: ["#b9b1d9", "#5d5478"],
  com: ["#8b82b0", "#857ca3"],
};

function tokens(line: string): [string, Ink][] {
  const [who, rest] = line.split(".");
  if (!rest) return [["deploy", "fn"], ["(", "pun"], ["theme", "name"], [");", "pun"]];
  return [[who, "name"], [".", "pun"], [rest.replace("();", ""), "fn"], ["();", "pun"]];
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** The code window. Returns where the end of each typed line is, for the sparks. */
function editor(c: Ctx, b: Box, t: number, toLight: boolean, lit: number): P[] {
  const script = SCRIPT[toLight ? "light" : "dark"];
  const tone = (night: string, day: string) => blend(night, day, lit);
  const row = b.h / 9.7;
  const size = Math.min(row * 0.6, b.w / 16.4);
  const r = Math.min(18, b.w * 0.035);

  c.save();
  c.shadowColor = "rgba(20,10,60,.45)";
  c.shadowBlur = b.w * 0.06;
  c.shadowOffsetY = b.w * 0.025;
  c.beginPath();
  c.roundRect(b.x, b.y, b.w, b.h, r);
  c.fillStyle = tone("#15102b", "#ffffff");
  c.fill();
  c.restore();
  c.save();
  c.beginPath();
  c.roundRect(b.x, b.y, b.w, b.h, r);
  c.clip();

  // title bar
  const bar = row * 1.35;
  c.fillStyle = tone("#221a42", "#efeafb");
  c.fillRect(b.x, b.y, b.w, bar);
  ["#ff6f7d", "#ffc55a", "#57d991"].forEach((k, i) => dot(c, b.x + size * (1.05 + i * 1.05), b.y + bar / 2, size * 0.3, k));
  c.textBaseline = "middle";
  c.font = `400 ${(size * 0.82).toFixed(1)}px "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace`;
  c.fillStyle = tone("#cfc6ee", "#4b4170");
  c.textAlign = "center";
  c.fillText("theme.ts", b.x + b.w / 2, b.y + bar / 2 + 1);
  c.textAlign = "left";

  c.font = `400 ${size.toFixed(1)}px "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace`;
  const ch = c.measureText("m").width;
  const left = b.x + ch * 3.1;
  const y = (n: number) => b.y + bar + row * (0.85 + n);
  const write = (parts: [string, Ink][], n: number, keys = Infinity) => {
    let [at, left_] = [0, keys];
    for (const [text, ink] of parts) {
      const part = text.slice(0, Math.max(0, left_));
      left_ -= text.length;
      c.fillStyle = tone(...INKS[ink]);
      c.fillText(part, left + at * ch, y(n));
      at += part.length;
    }
    return at;
  };

  // which row is being worked on
  const on = t < LINES_AT[0] - 40 ? 1 : t < LINES_AT[1] - 40 ? 3 : t < LINES_AT[2] - 40 ? 4 : 5;
  c.fillStyle = tone("#2a2150", "#f3effd");
  c.fillRect(b.x, y(on) - row / 2, b.w, row);
  c.textAlign = "right";
  for (let n = 0; n < 6; n++) {
    c.fillStyle = n === on ? tone("#cfc6ee", "#6b5f92") : tone("#5f5688", "#b9b1d2");
    c.fillText(String(n + 1), b.x + ch * 2.1, y(n));
  }
  c.textAlign = "left";

  write([["// the sky outside", "com"]], 0);
  // one word rubbed out, another typed
  const gone = Math.floor(span(t, 400, 560) * script.from.length);
  const come = Math.floor(span(t, 590, 760) * script.to.length + 0.001);
  const word = t < 575 ? script.from.slice(0, script.from.length - gone) : script.to.slice(0, come);
  write([["let", "kw"], [" theme ", "name"], ["= ", "pun"], [`"${word}"`, "str"], [";", "pun"]], 1);
  let caret: P = [left + (13 + word.length) * ch, y(1)];
  const ends = script.lines.map((line, i): P => {
    const keys = Math.floor((t - LINES_AT[i]) / PER_KEY);
    const typed = write(tokens(line), i + 3, Math.max(0, keys));
    if (t >= LINES_AT[i] - 40) caret = [left + typed * ch, y(i + 3)];
    return [left + line.length * ch, y(i + 3)];
  });
  if (t < DEPLOY && (t > 400 || Math.floor(t / 110) % 2)) {
    c.fillStyle = tone("#ffffff", "#2a1d5a");
    c.fillRect(caret[0] + 1, caret[1] - size * 0.62, Math.max(2, size * 0.11), size * 1.24);
  }

  // terminal
  const top = b.y + b.h - row * 1.75;
  c.fillStyle = tone("#0d091d", "#e7e0f8");
  c.fillRect(b.x, top, b.w, row * 1.8);
  const mid = top + row * 0.86;
  const done = span(t, DEPLOY, DEPLOY + 380);
  c.fillStyle = tone("#b9b1d9", "#5d5478");
  if (t < DEPLOY) c.fillText("$", b.x + ch * 1.1, mid);
  else if (done < 1) {
    const [bx, bw] = [b.x + ch * 1.2, b.w - ch * 2.4];
    c.beginPath();
    c.roundRect(bx, mid - size * 0.16, bw, size * 0.32, size);
    c.fillStyle = tone("#332a5c", "#cfc4ee");
    c.fill();
    c.beginPath();
    c.roundRect(bx, mid - size * 0.16, Math.max(size * 0.32, bw * ease(done)), size * 0.32, size);
    c.fillStyle = tone("#8ff0c8", "#12a174");
    c.fill();
  } else {
    const pop = spring(span(t, DEPLOY + 380, DEPLOY + 620));
    const [cx, rr] = [b.x + ch * 1.9, size * 0.62 * pop];
    dot(c, cx, mid, rr, tone("#2fd39a", "#12a174"));
    stroke(c, [[cx - rr * 0.42, mid + rr * 0.02], [cx - rr * 0.1, mid + rr * 0.34], [cx + rr * 0.46, mid - rr * 0.34]], rr * 0.24, "#ffffff", 0);
    c.fillStyle = tone("#f0ecff", "#1d1340");
    c.fillText(`${toLight ? "Light" : "Dark"} theme is live`, b.x + ch * 3.4, mid);
  }
  c.restore();
  return ends;
}

/* ---------- the whole scene at time t ---------- */

export interface Scene {
  w: number;
  h: number;
  toLight: boolean;
  /** The theme button, when it is on screen: the scene opens from it and the sun or moon lands in it. */
  home: { x: number; y: number } | null;
}

export function drawScene(c: Ctx, s: Scene, t: number) {
  const { w, h, toLight } = s;
  const tall = h > w * 1.05;
  const u = tall ? Math.min(w * 0.98, h * 0.45) : Math.min(h * 0.7, w * 0.42, 660);
  const ground = h - Math.max(18, h * 0.05);
  const x0 = tall ? w * 0.67 : w * 0.77;
  const sill = ground - u * 0.3;
  const R = tall ? w * 0.1 : Math.min(w * 0.08, h * 0.095);
  const card: Box = tall
    ? { x: w * 0.05, y: h * 0.205, w: w * 0.9, h: Math.min(h * 0.335, w * 0.78) }
    : { x: w * 0.065, y: h * 0.1, w: Math.min(w * 0.45, 740), h: Math.min(h * 0.43, w * 0.31) };
  const rest: P = tall ? [w * 0.74, h * 0.105] : [w * 0.845, h * 0.19];
  const from: P = tall ? [w * 0.24, h * 0.105] : [w * 0.63, h * 0.2];
  const home = s.home ?? { x: w - 60, y: -60 };

  const p = ease(span(t, SET_AT + 60, RISE_AT + 720));
  const day = toLight ? p : 1 - p;
  const lit = toLight ? ease(span(t, DEPLOY + 40, DEPLOY + 300)) : 1 - ease(span(t, DEPLOY + 40, DEPLOY + 300));
  const glow = Math.sin(Math.PI * p) * 0.8;
  const tone = (night: string, warm: string, noon: string) => {
    const base = blend(night, noon, day).match(/\d+/g)!.map(Number);
    const warmer = rgb(warm);
    return `rgb(${base.map((v, i) => Math.round(mix(v, warmer[i], glow))).join(",")})`;
  };

  c.globalCompositeOperation = "source-over";
  c.globalAlpha = 1;
  c.clearRect(0, 0, w, h);
  c.lineCap = "round";
  c.lineJoin = "round";

  // sky: night, a moment of dawn or dusk, day
  const sky = c.createLinearGradient(0, 0, 0, sill);
  sky.addColorStop(0, tone("#0a0c2c", "#5b48b8", "#74bcff"));
  sky.addColorStop(0.55, tone("#262272", "#e588b8", "#bfe2ff"));
  sky.addColorStop(1, tone("#6b4fc4", "#ffc9a3", "#fbeeff"));
  c.fillStyle = sky;
  c.fillRect(0, 0, w, h);

  const dark = (1 - day) ** 2;
  if (dark > 0.02) {
    c.fillStyle = "#ffffff";
    for (let i = 0; i < 90; i++) {
      const show = toLight ? 1 : span(p, chance(i + 300) * 0.6, chance(i + 300) * 0.6 + 0.3);
      c.globalAlpha = dark * show * (0.3 + 0.6 * Math.abs(Math.sin(i + t / 420)));
      const z = 0.8 + (i % 3) * 0.55;
      c.fillRect(chance(i) * w, chance(i + 500) * sill * 0.8, z, z);
    }
    for (let i = 0; i < 9; i++) {
      c.globalAlpha = dark * (toLight ? 1 : span(p, 0.3 + i * 0.05, 0.55 + i * 0.05));
      sparkle(c, (0.04 + chance(i + 40) * 0.92) * w, (0.04 + chance(i + 60) * 0.4) * h, R * (0.16 + 0.1 * chance(i + 80)) * (0.85 + 0.25 * Math.sin(t / 260 + i * 2)));
    }
    c.globalAlpha = 1;
  }

  // the old one goes down behind the city, the new one comes up
  const down = span(t, SET_AT, SET_AT + 640);
  if (down < 1) {
    const y = mix(from[1], sill + R * 2, down * down * (1.4 - 0.4 * down)) - Math.sin(Math.min(1, down * 3) * Math.PI) * R * 0.25;
    if (toLight) moon(c, from[0], y, R * 0.92, 0.1);
    else sun(c, from[0], y, R * 0.86, t / 2600);
  }
  const rise = spring(span(t, RISE_AT, RISE_AT + 780));
  const at: P = [rest[0], mix(sill + R * 3, rest[1], rise)];
  const fly = ease(span(t, LEAVE, END - 60));
  const newOne = () => {
    const x = mix(at[0], home.x, fly);
    const y = mix(at[1], home.y, fly) + Math.sin(Math.PI * fly) * h * 0.06;
    const r = mix(R, 9, fly);
    c.globalAlpha = 1 - span(t, END - 120, END);
    if (toLight) sun(c, x, y, r, t / 1500);
    else moon(c, x, y, r * 1.06, Math.sin(t / 500) * 0.06);
    c.globalAlpha = 1;
  };
  if (t > RISE_AT && t < LEAVE) newOne();

  // clouds drift in with the day
  if (day > 0.02) {
    (tall
      ? ([[toLight ? 0.15 : 0.86, 0.08, 0.7, -1], [toLight ? 0.42 : 0.6, 0.125, 0.5, -1], [1, 0.56, 0.8, 1]] as const)
      : ([[0.14, 0.045, 0.5, -1], [toLight ? 0.6 : 0.86, 0.1, 0.72, -1], [0.95, 0.4, 0.8, 1]] as const)
    ).forEach(([fx, fy, size, side], i) => {
      c.globalAlpha = ease(day);
      cloud(c, fx * w + side * (1 - ease(day)) * w * 0.25 + Math.sin(t / 900 + i) * 5, fy * h + (tall ? h * 0.03 : 0), R * size);
    });
    c.globalAlpha = 1;
  }

  // the city
  const k = tall ? 0.7 : 1;
  const city = (seed: number, tallest: number, night: string, warm: string, noon: string, windows: number) => {
    let x = -20;
    for (let i = 0; x < w + 20; i++) {
      const bw = (34 + chance(seed + i) * 46) * k * (h / 900 + 0.25);
      const bh = sill * tallest * (0.45 + 0.55 * chance(seed + i + 50));
      c.fillStyle = tone(night, warm, noon);
      c.fillRect(x, sill - bh, bw + 1, bh + 2);
      if (chance(seed + i + 90) > 0.72) c.fillRect(x + bw * 0.46, sill - bh * 1.16, bw * 0.06 + 1, bh * 0.2);
      const cell = bw / 5;
      if (windows) {
        for (let a = 0; a < 4; a++) {
          for (let b = 0; b * cell * 1.5 < bh - cell * 1.6; b++) {
            const luck = chance(seed + i * 37 + a * 7 + b * 13);
            const on = luck > 0.52 ? clamp((1 - day) * 2.2 - luck) : 0;
            c.globalAlpha = windows * (on > 0.02 ? on : 0.16 * day);
            c.fillStyle = on > 0.02 ? "#ffdf9a" : "#ffffff";
            c.fillRect(x + cell * (0.72 + a), sill - bh + cell * (0.9 + b * 1.5), cell * 0.52, cell * 0.8);
          }
        }
        c.globalAlpha = 1;
      }
      x += bw;
    }
  };
  city(10, 0.42, "#37307f", "#b57bc0", "#c3d2ff", 0);
  city(200, 0.3, "#211c5c", "#7d5aa8", "#9fb2f4", 0.95);

  // window frames, wall, floor
  const wall = tone("#171243", "#5a3f86", "#f3effd");
  const trim = tone("#322a78", "#8d66b4", "#ffffff");
  const post = Math.max(6, w * 0.007);
  c.fillStyle = wall;
  for (const f of tall ? [0.5] : [0.02, 0.345, 0.665, 0.98]) {
    c.fillRect(f * w - post / 2, 0, post, sill);
    c.fillStyle = trim;
    c.fillRect(f * w - post / 2, 0, Math.max(1, post * 0.2), sill);
    c.fillStyle = wall;
  }
  c.fillRect(0, 0, w, post);
  c.fillRect(0, sill, w, h - sill);
  c.fillStyle = trim;
  c.fillRect(0, sill - u * 0.008, w, u * 0.018);
  const boards = c.createLinearGradient(0, ground - u * 0.03, 0, h);
  boards.addColorStop(0, tone("#221a55", "#6d4a9c", "#ddd3f6"));
  boards.addColorStop(1, tone("#0e0b2c", "#39285f", "#b5a8e0"));
  c.fillStyle = boards;
  c.fillRect(0, ground - u * 0.035, w, h);

  /* ---------- desk and coder ---------- */

  const hit = Math.exp(-Math.max(0, t - DEPLOY) / 120) * (t > DEPLOY ? 1 : 0);
  const typing =
    (t > 380 && t < 790) || (t > LINES_AT[0] && t < LINES_AT[0] + 11 * PER_KEY) || (t > LINES_AT[1] && t < LINES_AT[1] + 12 * PER_KEY) || (t > LINES_AT[2] && t < LINES_AT[2] + 14 * PER_KEY);
  const cheer = ease(span(t, DEPLOY + 400, DEPLOY + 620)) * (1 - ease(span(t, LEAVE + 60, LEAVE + 320)));
  const pose: Pose = {
    near: t > DEPLOY - 130 && t < DEPLOY ? 2.6 * ease(span(t, DEPLOY - 130, DEPLOY - 30)) : typing ? Math.abs(Math.sin(t / 37)) : 0.1,
    far: typing ? Math.abs(Math.cos(t / 37)) : 0.1,
    back: ease(span(t, DEPLOY + 260, DEPLOY + 560)) * 0.9,
    cheer,
    blink: t % 1700 > 1590,
    glow: 1 - day * 0.75,
  };

  c.save();
  c.translate(x0, ground);
  c.scale(u, u);

  // plant and floor lamp keep the room lived in
  const pot = tall ? 0.36 : 0.5;
  for (const [dx, dy, turn] of [[-0.09, -0.36, -0.7], [0.02, -0.43, -0.05], [0.1, -0.37, 0.6], [-0.045, -0.46, -0.32], [0.075, -0.47, 0.3]]) {
    const sway = Math.sin(t / 500 + dx * 20) * 0.02;
    stroke(c, [[pot, -0.14], [pot + dx * 0.4, -0.28], [pot + dx + sway, dy]], 0.008, tone("#2f7a66", "#4d8a72", "#4fae86"));
    c.save();
    c.translate(pot + dx + sway, dy);
    c.rotate(turn + sway);
    shape(c, [[0, 0.09], [-0.048, 0.01], [0, -0.1], [0.048, 0.01]], tone("#3a9a80", "#58a083", "#63c79c"), 0.9);
    stroke(c, [[0, 0.08], [0, -0.07]], 0.004, "rgba(255,255,255,.4)", 0);
    c.restore();
  }
  shape(c, [[pot - 0.075, -0.16], [pot + 0.075, -0.16], [pot + 0.055, -0.005], [pot - 0.055, -0.005]], tone("#cfc6f2", "#e4c6dd", "#ffffff"), 0.12);

  dot(c, -0.05, 0.004, 0.34, "rgba(20,10,60,.22)", 0.016);
  coder(c, pose);

  // desk
  const end = tall ? -1.1 : -1.18;
  const wood = tone("#8a74d8", "#c593c8", "#ffffff");
  const legs = tone("#4f4296", "#8a63a8", "#c9bdec");
  for (const x of [end + 0.08, end + 0.13, -0.265, -0.215]) stroke(c, [[x, DESK + 0.02], [x + (x < -0.5 ? -0.035 : 0.035) * (x === end + 0.13 || x === -0.265 ? -1 : 1), -0.004]], 0.016, legs, 0);
  c.beginPath();
  c.roundRect(end, DESK, -0.16 - end, 0.026, 0.012);
  c.fillStyle = wood;
  c.fill();
  c.fillStyle = "rgba(40,20,100,.16)";
  c.fillRect(end + 0.01, DESK + 0.017, -0.18 - end, 0.009);

  // everything on the desk jumps when Enter lands
  c.translate(0, -hit * 0.012);
  const lamp = tall ? -0.56 : -1.0;
  const lampOn = 1 - day;
  c.save();
  c.translate(lamp, DESK);
  c.scale(tall ? 1 : 0.82, tall ? 1 : 0.82);
  c.translate(-lamp, -DESK);
  stroke(c, [[lamp, DESK - 0.006], [lamp - 0.05, DESK - 0.14], [lamp + 0.03, DESK - 0.25]], 0.011, tone("#e9e2ff", "#f5d7e4", "#6f5fc0"), 0.2);
  shape(c, [[lamp - 0.05, DESK - 0.001], [lamp - 0.04, DESK - 0.015], [lamp + 0.04, DESK - 0.015], [lamp + 0.05, DESK - 0.001]], tone("#e9e2ff", "#f5d7e4", "#6f5fc0"), 0.4);
  if (lampOn > 0.03) {
    const cone = c.createLinearGradient(0, DESK - 0.22, 0, DESK);
    cone.addColorStop(0, `rgba(255,222,150,${(0.62 * lampOn).toFixed(3)})`);
    cone.addColorStop(1, "rgba(255,222,150,0.04)");
    c.beginPath();
    c.moveTo(lamp + 0.0, DESK - 0.215);
    c.lineTo(lamp + 0.1, DESK - 0.205);
    c.lineTo(lamp + 0.2, DESK);
    c.lineTo(lamp - 0.06, DESK);
    c.fillStyle = cone;
    c.fill();
  }
  shape(c, [[lamp + 0.0, DESK - 0.272], [lamp + 0.05, DESK - 0.282], [lamp + 0.115, DESK - 0.203], [lamp - 0.018, DESK - 0.214]], tone("#ffe2a0", "#ffd6b0", "#8a78e0"), 0.35);
  c.restore();

  // mug with steam
  const mug = tall ? -0.62 : -0.68;
  if (!tall) {
    c.beginPath();
    c.roundRect(mug - 0.03, DESK - 0.072, 0.06, 0.072, 0.01);
    c.fillStyle = tone("#ff9fc4", "#ffb0b8", "#ff8fb6");
    c.fill();
    stroke(c, [[mug - 0.03, DESK - 0.058], [mug - 0.056, DESK - 0.04], [mug - 0.03, DESK - 0.02]], 0.009, tone("#ff9fc4", "#ffb0b8", "#ff8fb6"));
    for (const q of [0, 1]) {
      const f = (t / 1100 + q * 0.5) % 1;
      c.globalAlpha = Math.sin(Math.PI * f) * 0.5;
      stroke(c, [[mug - 0.008, DESK - 0.085 - f * 0.05], [mug + 0.01, DESK - 0.105 - f * 0.05], [mug - 0.006, DESK - 0.13 - f * 0.05]], 0.006, "#ffffff");
    }
    c.globalAlpha = 1;
  }

  // laptop, its screen toward him
  const shineOn = c.createRadialGradient(-0.36, DESK - 0.1, 0.01, -0.3, DESK - 0.12, 0.3);
  shineOn.addColorStop(0, `rgba(170,205,255,${(0.5 * (1 - day * 0.8)).toFixed(3)})`);
  shineOn.addColorStop(1, "rgba(170,205,255,0)");
  c.fillStyle = shineOn;
  c.fillRect(-0.66, DESK - 0.42, 0.62, 0.42);
  stroke(c, [[-0.415, DESK - 0.014], [-0.2, DESK - 0.01]], 0.015, "#cfc7ea", 0);
  stroke(c, [[-0.415, DESK - 0.016], [-0.468, DESK - 0.2]], 0.014, "#e9e4fa", 0);
  stroke(c, [[-0.406, DESK - 0.026], [-0.456, DESK - 0.194]], 0.005, "#8fc2ff", 0);
  c.restore();

  // light from the laptop carries the code to the big window
  const lid: P = [x0 - 0.47 * u, ground + (DESK - 0.19) * u];
  const beam = c.createLinearGradient(lid[0], lid[1], card.x + card.w * 0.75, card.y + card.h * 0.6);
  beam.addColorStop(0, `rgba(190,170,255,${mix(0.5, 0.6, lit)})`);
  beam.addColorStop(1, "rgba(190,170,255,.05)");
  c.beginPath();
  c.moveTo(...lid);
  if (tall) {
    c.lineTo(card.x + card.w * 0.94, card.y + card.h - 4);
    c.lineTo(card.x + card.w * 0.06, card.y + card.h - 4);
  } else {
    c.lineTo(card.x + card.w - 4, card.y + card.h * 0.12);
    c.lineTo(card.x + card.w * 0.5, card.y + card.h - 4);
  }
  c.closePath();
  c.fillStyle = beam;
  c.fill();

  const float = Math.sin(t / 620) * 3;
  const ends = editor(c, { ...card, y: card.y + float + (1 - out(span(t, 120, 520))) * 40 }, t, toLight, lit);

  // a finished line flies to what it commands
  const spark = (a: P, b: P, when: number) => {
    const q = span(t, when, when + 190);
    if (q <= 0 || q >= 1) return;
    for (let i = 0; i < 12; i++) {
      const f = clamp(q - i * 0.028);
      const x = mix(a[0], b[0], ease(f));
      const y = mix(a[1], b[1], ease(f)) - Math.sin(Math.PI * f) * h * 0.06;
      c.globalAlpha = (1 - i / 12) * 0.9;
      dot(c, x, y, Math.max(1, u * 0.011 * (1 - i / 14)), i ? "#ffd98a" : "#ffffff");
    }
    c.globalAlpha = 1;
  };
  spark(ends[0], from, SET_AT - 190);
  spark(ends[1], [rest[0], Math.min(sill - R, h * 0.6)], RISE_AT - 190);

  // deploy: a ring of light leaves the window
  const ring = span(t, DEPLOY, DEPLOY + 620);
  if (ring > 0 && ring < 1) {
    c.globalAlpha = (1 - ring) * 0.7;
    c.lineWidth = 10 * (1 - ring) + 1;
    c.strokeStyle = toLight ? "#fff3c8" : "#cbb8ff";
    c.beginPath();
    c.arc(card.x + card.w / 2, card.y + card.h / 2, card.w * 0.3 + out(ring) * Math.hypot(w, h) * 0.6, 0, 7);
    c.stroke();
    c.globalAlpha = 1;
  }

  /* ---------- in and out ---------- */

  const far = Math.hypot(w, h);
  if (t < ENTER) {
    c.globalCompositeOperation = "destination-in";
    dot(c, home.x, home.y, far * ease(span(t, 0, ENTER)), "#000");
    c.globalCompositeOperation = "source-over";
  }
  if (t >= LEAVE) {
    const open = far * 1.05 * Math.pow(span(t, LEAVE, END - 120), 1.7);
    c.globalCompositeOperation = "destination-out";
    dot(c, at[0], at[1], open, "#000");
    c.globalCompositeOperation = "source-over";
    c.globalAlpha = 1 - span(t, LEAVE + 200, END - 120);
    c.lineWidth = 5;
    c.strokeStyle = toLight ? "#ffe9a8" : "#cfc2ff";
    c.beginPath();
    c.arc(at[0], at[1], open + 2, 0, 7);
    c.stroke();
    c.globalAlpha = 1;
    newOne();
  }
}

/** Runs the scene over the page. Resolves when the page is clear again. */
export async function playCoder({ toLight, swap }: { toLight: boolean; swap: () => void }): Promise<void> {
  // The code font may not have been needed yet.
  await Promise.race([
    Promise.resolve(document.fonts?.load?.('400 16px "JetBrains Mono"')).catch(() => {}),
    new Promise((r) => setTimeout(r, 250)),
  ]);
  return new Promise((resolve) => {
    const canvas = document.createElement("canvas");
    const c = canvas.getContext("2d");
    if (!c) {
      swap();
      return resolve();
    }
    const w = window.innerWidth;
    const h = window.innerHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(5e6 / (w * h)));
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    canvas.className = "coder-scene";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    const button = document.querySelector("[data-theme-button]");
    const box = button?.getBoundingClientRect();
    const home = box && box.bottom > 0 ? { x: box.left + box.width / 2, y: box.top + box.height / 2 } : null;
    const scene: Scene = { w, h, toLight, home };
    let start = performance.now();
    let swapped = false;
    let frame = 0;

    const finish = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("resize", finish);
      if (!swapped) swap();
      canvas.remove();
      button?.animate?.([{ scale: 1 }, { scale: 1.28 }, { scale: 1 }], { duration: 420, easing: "cubic-bezier(0.34, 1.5, 0.5, 1)" });
      resolve();
    };
    // One tap, or Escape, goes straight to the end.
    const skip = (e: Event) => {
      if (e instanceof KeyboardEvent && e.key !== "Escape") return;
      const now = performance.now();
      if (now - start < LEAVE) start = now - LEAVE;
    };
    const tick = (now: number) => {
      const t = now - start;
      if (t >= END) return finish();
      if (!swapped && t >= SWAP) {
        swapped = true;
        swap();
      }
      c.setTransform(scale, 0, 0, scale, 0, 0);
      drawScene(c, scene, Math.max(0, t));
      frame = requestAnimationFrame(tick);
    };
    canvas.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    window.addEventListener("resize", finish);
    frame = requestAnimationFrame(tick);
  });
}
