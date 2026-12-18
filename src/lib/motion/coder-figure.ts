/**
 * The coder of the theme change, sitting at his desk and facing left.
 * One unit is his standing height; y runs down from the floor at 0, his hip is near x = 0.
 */

export type Ctx = CanvasRenderingContext2D;
export type P = [number, number];

export interface Pose {
  /** Height of each hand over the keys, 0 to 1. */
  near: number;
  far: number;
  /** 0 bent over the keyboard, 1 leaning back. */
  back: number;
  /** 0 typing, 1 both arms in the air. */
  cheer: number;
  blink: boolean;
  /** Light of the screen on his face, 0 to 1. */
  glow: number;
}

const TONE = {
  skin: "#c98f67",
  skinDark: "#a56c48",
  shirt: "#f2effb",
  shirtDark: "#bdb7da",
  check: "#594f86",
  legs: "#3a4274",
  legsDark: "#262b50",
  hair: "#1d1826",
  hairLight: "#453a55",
  phones: "#b79bff",
  phonesDark: "#7d5fd6",
};

/** Height of the desk top. */
export const DESK = -0.418;

const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const between = (a: P, b: P, k: number): P => [mix(a[0], b[0], k), mix(a[1], b[1], k)];

/** Smooth closed or open line through points. */
export function curve(c: Ctx, pts: P[], closed = true, pull = 0.5) {
  const n = pts.length;
  const at = (i: number) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  c.beginPath();
  c.moveTo(...pts[0]);
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, d, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const k = pull / 3;
    c.bezierCurveTo(b[0] + (d[0] - a[0]) * k, b[1] + (d[1] - a[1]) * k, d[0] - (e[0] - b[0]) * k, d[1] - (e[1] - b[1]) * k, d[0], d[1]);
  }
  if (closed) c.closePath();
}
export const shape = (c: Ctx, pts: P[], fill: string | CanvasGradient, pull = 1) => {
  curve(c, pts, true, pull);
  c.fillStyle = fill;
  c.fill();
};
export const stroke = (c: Ctx, pts: P[], width: number, colour: string, pull = 1) => {
  curve(c, pts, false, pull);
  c.lineWidth = width;
  c.strokeStyle = colour;
  c.stroke();
};
export const dot = (c: Ctx, x: number, y: number, r: number, fill: string | CanvasGradient, ry = r, turn = 0) => {
  c.beginPath();
  c.ellipse(x, y, r, ry, turn, 0, 7);
  c.fillStyle = fill;
  c.fill();
};
const sheen = (c: Ctx, a: P, b: P, light: string, dark: string) => {
  const g = c.createLinearGradient(...a, ...b);
  g.addColorStop(0, light);
  g.addColorStop(0.45, light);
  g.addColorStop(1, dark);
  return g;
};

function bone(c: Ctx, a: P, b: P, ra: number, rb: number) {
  const t = Math.atan2(b[1] - a[1], b[0] - a[0]);
  c.moveTo(a[0] + ra * Math.cos(t + Math.PI / 2), a[1] + ra * Math.sin(t + Math.PI / 2));
  c.arc(a[0], a[1], ra, t + Math.PI / 2, t + Math.PI * 1.5);
  c.arc(b[0], b[1], rb, t - Math.PI / 2, t + Math.PI / 2);
  c.closePath();
}

/** Tapered limb with a lit side and a shaded side; `extra` can print a pattern on it. */
function limb(c: Ctx, pts: [P, P, P], r: [number, number, number], light: string, dark: string, extra?: () => void) {
  c.beginPath();
  bone(c, pts[0], pts[1], r[0], r[1]);
  bone(c, pts[1], pts[2], r[1], r[2]);
  c.fillStyle = dark;
  c.fill();
  c.save();
  c.clip();
  const q = pts.map(([x, y], i) => [x - r[i] * 0.42, y - r[i] * 0.16] as P);
  c.beginPath();
  bone(c, q[0], q[1], r[0] * 0.86, r[1] * 0.86);
  bone(c, q[1], q[2], r[1] * 0.86, r[2] * 0.86);
  c.fillStyle = light;
  c.fill();
  extra?.();
  c.restore();
}

/** Elbow or knee between two points. */
function joint(a: P, b: P, l1: number, l2: number, side: 1 | -1): P {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const full = Math.hypot(dx, dy) || 0.001;
  const d = Math.min(full, l1 + l2 - 0.0005);
  const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const off = Math.sqrt(Math.max(0, l1 * l1 - along * along)) * side;
  return [a[0] + (dx / full) * along - (dy / full) * off, a[1] + (dy / full) * along + (dx / full) * off];
}

/** Woven check, drawn in the direction the cloth hangs. */
function checks(c: Ctx, at: P, turn: number, strength: number) {
  c.save();
  c.translate(...at);
  c.rotate(turn);
  c.strokeStyle = TONE.check;
  for (let i = -6; i <= 6; i++) {
    const v = i * 0.042;
    c.globalAlpha = strength * (i % 2 ? 0.26 : 0.6);
    c.lineWidth = i % 2 ? 0.013 : 0.006;
    c.beginPath();
    c.moveTo(v, -0.3);
    c.lineTo(v, 0.3);
    c.moveTo(-0.3, v);
    c.lineTo(0.3, v);
    c.stroke();
  }
  c.restore();
}

function skeleton(p: Pose) {
  const lean = mix(-0.15, 0.17, p.back);
  const hip: P = [0.02, -0.302];
  const up: P = [Math.sin(lean), -Math.cos(lean)];
  const right: P = [Math.cos(lean), Math.sin(lean)];
  const on = (along: number, across: number): P => [hip[0] + up[0] * along + right[0] * across, hip[1] + up[1] * along + right[1] * across];
  const shoulder = on(0.272, 0);
  const neck = on(0.305, 0.002);
  const tilt = mix(-0.14, -0.06, p.back);
  const head: P = [neck[0] + Math.sin(tilt) * 0.083 - 0.004, neck[1] - Math.cos(tilt) * 0.083];
  const raise = (dx: number, dy: number): P => [shoulder[0] + dx, shoulder[1] - dy];
  return {
    lean,
    tilt,
    hip,
    on,
    shoulder,
    neck,
    head,
    near: between([-0.268, DESK - 0.034 - p.near * 0.024], raise(0.13, 0.262), p.cheer),
    far: between([-0.3, DESK - 0.036 - p.far * 0.024], raise(-0.215, 0.212), p.cheer),
  };
}
type Bones = ReturnType<typeof skeleton>;

function chair(c: Ctx, lean: number) {
  const dark = "#4a3f86";
  // star base on wheels, gas column
  for (const x of [-0.15, 0.02, 0.19]) {
    stroke(c, [[0.02, -0.085], [x, -0.034]], 0.018, dark, 0);
    dot(c, x, -0.017, 0.017, "#2b2450");
    dot(c, x, -0.017, 0.006, "#8f82cf");
  }
  stroke(c, [[0.02, -0.21], [0.02, -0.08]], 0.028, "#8f82cf", 0);
  c.save();
  c.translate(0.1, -0.24);
  c.rotate(lean * 0.9);
  c.translate(-0.1, 0.24);
  shape(c, [[0.118, -0.25], [0.128, -0.42], [0.11, -0.6], [0.135, -0.645], [0.172, -0.62], [0.186, -0.44], [0.172, -0.25]], sheen(c, [0.1, -0.5], [0.19, -0.4], "#8b76e6", "#5a48ab"), 0.8);
  stroke(c, [[0.158, -0.3], [0.168, -0.45], [0.152, -0.6]], 0.006, "#b7a6ff");
  c.restore();
  stroke(c, [[0.15, -0.28], [0.12, -0.222], [0.04, -0.215]], 0.02, dark, 0.8);
  c.beginPath();
  c.roundRect(-0.16, -0.248, 0.31, 0.044, 0.022);
  c.fillStyle = sheen(c, [0, -0.25], [0, -0.2], "#8b76e6", "#5a48ab");
  c.fill();
}

function leg(c: Ctx, hip: P, foot: P, near: boolean) {
  const knee = joint(hip, foot, 0.272, 0.268, 1);
  const [x, y] = foot;
  limb(c, [knee, between(knee, foot, 0.5), foot], [0.03, 0.026, 0.018], near ? TONE.skin : TONE.skinDark, TONE.skinDark);
  shape(c, [[x + 0.032, y - 0.022], [x + 0.04, y + 0.012], [x - 0.02, y + 0.018], [x - 0.092, y + 0.018], [x - 0.095, y + 0.002], [x - 0.052, y - 0.01], [x - 0.02, y - 0.026]], near ? "#ffffff" : "#d5d0ea", 0.9);
  c.beginPath();
  c.roundRect(x - 0.098, y + 0.01, 0.142, 0.019, 0.009);
  c.fillStyle = TONE.phones;
  c.fill();
  stroke(c, [[x - 0.045, y - 0.012], [x - 0.028, y + 0.002]], 0.005, "#8d82b8");
  stroke(c, [[x - 0.03, y - 0.018], [x - 0.013, y - 0.003]], 0.005, "#8d82b8");
  limb(c, [hip, knee, between(knee, foot, 0.84)], near ? [0.07, 0.048, 0.034] : [0.066, 0.046, 0.032], near ? TONE.legs : TONE.legsDark, TONE.legsDark);
}

function arm(c: Ctx, from: P, to: P, near: boolean, cheer: number) {
  const elbow = joint(from, to, 0.158, 0.15, to[1] < from[1] - 0.12 ? 1 : -1);
  const skin = near ? TONE.skin : TONE.skinDark;
  limb(c, [elbow, between(elbow, to, 0.5), to], [0.026, 0.023, 0.017], skin, TONE.skinDark);
  // sleeve rolled to the elbow
  const roll = between(elbow, to, 0.16);
  limb(c, [from, between(from, elbow, 0.5), roll], [0.045, 0.04, 0.034], near ? TONE.shirt : TONE.shirtDark, near ? TONE.shirtDark : "#8f88b4", () =>
    checks(c, between(from, elbow, 0.5), Math.atan2(elbow[1] - from[1], elbow[0] - from[0]), near ? 0.8 : 0.6)
  );
  c.beginPath();
  bone(c, between(elbow, to, 0.05), between(elbow, to, 0.18), 0.0345, 0.034);
  c.fillStyle = near ? "#ffffff" : "#cfcae6";
  c.fill();
  if (near && cheer < 0.5) {
    c.beginPath();
    bone(c, between(elbow, to, 0.74), between(elbow, to, 0.83), 0.0205, 0.02);
    c.fillStyle = "#2a2550";
    c.fill();
    dot(c, ...between(elbow, to, 0.78), 0.009, "#7ff0c4");
  }
  const dark = TONE.skinDark;
  if (cheer < 0.5) {
    // palm over the keys, fingers curling down to the left
    shape(c, [[to[0] + 0.016, to[1] - 0.014], [to[0] - 0.012, to[1] - 0.019], [to[0] - 0.035, to[1] - 0.004], [to[0] - 0.039, to[1] + 0.016], [to[0] - 0.026, to[1] + 0.012], [to[0] + 0.012, to[1] + 0.013]], skin, 0.9);
    stroke(c, [[to[0] - 0.021, to[1] - 0.004], [to[0] - 0.028, to[1] + 0.014]], 0.0032, dark);
  } else {
    dot(c, to[0], to[1], 0.0225, skin, 0.021);
    for (let i = -1; i < 3; i++) stroke(c, [[to[0] + i * 0.009, to[1] - 0.01], [to[0] + i * 0.0125, to[1] - 0.04]], 0.0085, skin);
  }
}

/** Head outline in its own space: nose to the left, about one unit tall. */
const FACE: P[] = [
  [-0.3, -0.36], [-0.385, -0.2], [-0.39, -0.07], [-0.375, -0.02], [-0.43, 0.09], [-0.47, 0.145], [-0.43, 0.185], [-0.392, 0.195],
  [-0.41, 0.24], [-0.388, 0.268], [-0.405, 0.3], [-0.375, 0.345], [-0.382, 0.42], [-0.32, 0.49], [-0.2, 0.485], [-0.02, 0.4], [0.1, 0.24], [0.2, 0.1], [0.28, -0.1], [0.2, -0.34], [-0.05, -0.46],
];

function head(c: Ctx, j: Bones, p: Pose) {
  const ink = "#1c1428";
  limb(c, [between(j.neck, j.shoulder, 0.55), j.neck, between(j.neck, j.head, 0.62)], [0.034, 0.029, 0.028], TONE.skin, TONE.skinDark);
  c.save();
  c.translate(...j.head);
  c.rotate(j.tilt);
  c.scale(0.142, 0.142);
  shape(c, FACE, sheen(c, [-0.4, -0.2], [0.3, 0.25], TONE.skin, TONE.skinDark), 1);
  c.globalAlpha = 0.28;
  dot(c, -0.2, 0.17, 0.09, "#f08a78", 0.06);
  c.globalAlpha = 1;

  // eye, brow, smile
  if (p.blink || p.cheer > 0.5) stroke(c, [[-0.33, 0.01], [-0.265, p.cheer > 0.5 ? -0.03 : 0.03], [-0.2, 0.006]], 0.028, ink);
  else {
    shape(c, [[-0.335, 0.008], [-0.27, -0.045], [-0.2, 0.0], [-0.265, 0.035]], "#ffffff");
    dot(c, -0.29, 0.002, 0.034, ink, 0.04);
    dot(c, -0.3, -0.012, 0.01, "#ffffff");
    stroke(c, [[-0.342, 0.004], [-0.27, -0.052], [-0.19, -0.008]], 0.022, ink);
  }
  stroke(c, [[-0.355, -0.1 - p.cheer * 0.03], [-0.27, -0.14 - p.cheer * 0.03], [-0.165, -0.115]], 0.045, TONE.hair);
  if (p.cheer > 0.5) shape(c, [[-0.39, 0.25], [-0.32, 0.262], [-0.235, 0.225], [-0.275, 0.335], [-0.35, 0.34]], "#7a2f34");
  else stroke(c, [[-0.385, 0.272], [-0.32, 0.288], [-0.255, 0.268], [-0.225, 0.235]], 0.026, "#7a2f34");
  if (p.cheer > 0.5) stroke(c, [[-0.372, 0.268], [-0.32, 0.275], [-0.26, 0.254]], 0.026, "#ffffff");

  // trimmed beard, swept-back quiff, short sides
  shape(c, [[0.1, 0.12], [0.04, 0.2], [-0.1, 0.27], [-0.2, 0.3], [-0.26, 0.345], [-0.36, 0.35], [-0.395, 0.42], [-0.33, 0.515], [-0.19, 0.51], [0, 0.42], [0.12, 0.26]], TONE.hair);
  stroke(c, [[-0.405, 0.205], [-0.33, 0.195], [-0.25, 0.235], [-0.2, 0.31]], 0.035, TONE.hair);
  shape(c, [[-0.31, -0.28], [-0.42, -0.44], [-0.34, -0.64], [-0.08, -0.7], [0.2, -0.6], [0.36, -0.34], [0.33, -0.02], [0.2, 0.14], [0.14, 0.06], [0.1, -0.12], [0.02, -0.24], [-0.14, -0.26]], TONE.hair);
  stroke(c, [[-0.34, -0.46], [-0.12, -0.6], [0.16, -0.5]], 0.035, TONE.hairLight);
  stroke(c, [[-0.3, -0.36], [-0.08, -0.48], [0.18, -0.36]], 0.028, TONE.hairLight);

  // headphones
  stroke(c, [[0.1, 0.0], [0.15, -0.36], [0.05, -0.73]], 0.085, TONE.phonesDark);
  stroke(c, [[0.085, -0.02], [0.13, -0.36], [0.035, -0.73]], 0.04, TONE.phones);
  dot(c, 0.1, 0.055, 0.135, TONE.phonesDark, 0.175, 0.08);
  dot(c, 0.075, 0.05, 0.115, TONE.phones, 0.155, 0.08);
  dot(c, 0.068, 0.048, 0.05, "#e9e0ff", 0.07, 0.08);

  // the screen lights his face
  if (p.glow > 0.02) {
    const g = c.createLinearGradient(-0.5, 0.1, 0.02, 0);
    g.addColorStop(0, `rgba(170,205,255,${(0.5 * p.glow).toFixed(3)})`);
    g.addColorStop(1, "rgba(170,205,255,0)");
    curve(c, FACE, true, 1);
    c.fillStyle = g;
    c.fill();
  }
  c.restore();
}

/** Chair and everything behind the desk edge. */
export function coder(c: Ctx, p: Pose) {
  const j = skeleton(p);
  const on = j.on;
  chair(c, j.lean);
  arm(c, on(0.262, 0.03), j.far, false, p.cheer);
  leg(c, [j.hip[0] + 0.01, j.hip[1] + 0.01], [-0.125, -0.028], false);
  leg(c, j.hip, [-0.245, -0.028], true);

  // white tee under an open checked shirt
  shape(c, [on(0.3, -0.03), on(0.29, 0.05), on(0.1, 0.05), on(-0.02, 0.04), on(-0.03, -0.066), on(0.1, -0.072), on(0.24, -0.074)], "#ffffff", 0.8);
  const shirt: P[] = [on(0.302, 0.012), on(0.292, 0.056), on(0.255, 0.09), on(0.15, 0.092), on(0.02, 0.086), on(-0.055, 0.082), on(-0.062, -0.03), on(0.02, -0.052), on(0.13, -0.046), on(0.22, -0.056), on(0.275, -0.046)];
  shape(c, shirt, sheen(c, on(0.15, -0.09), on(0.13, 0.11), TONE.shirt, TONE.shirtDark), 0.8);
  c.save();
  curve(c, shirt, true, 0.8);
  c.clip();
  checks(c, on(0.12, 0.02), j.lean, 0.85);
  c.restore();
  stroke(c, [on(0.27, -0.048), on(0.14, -0.046), on(0.02, -0.052), on(-0.058, -0.034)], 0.007, "#ffffff", 0.8);
  shape(c, [on(0.312, -0.008), on(0.305, 0.04), on(0.272, 0.03), on(0.246, -0.052), on(0.272, -0.056)], "#ffffff", 0.35);
  stroke(c, [on(0.3, 0.02), on(0.262, -0.034)], 0.005, "#c9c2e4");
  head(c, j, p);
  arm(c, on(0.252, -0.012), j.near, true, p.cheer);
}

/** Head and shoulders only, for the chat button's picture (scripts/generate-chat-host.mjs). */
export function bust(c: Ctx, p: Pose) {
  const j = skeleton(p);
  const on = j.on;
  const shirt: P[] = [on(0.302, 0.012), on(0.296, 0.07), on(0.262, 0.118), on(0.16, 0.14), on(0.06, 0.15), on(0.06, -0.13), on(0.16, -0.118), on(0.244, -0.094), on(0.284, -0.05)];
  shape(c, shirt, sheen(c, on(0.15, -0.12), on(0.13, 0.13), TONE.shirt, TONE.shirtDark), 0.7);
  c.save();
  curve(c, shirt, true, 0.7);
  c.clip();
  checks(c, on(0.12, 0.02), j.lean, 0.85);
  c.restore();
  shape(c, [on(0.312, -0.012), on(0.305, 0.04), on(0.262, 0.028), on(0.2, -0.03), on(0.262, -0.062)], "#ffffff", 0.35);
  // The smile comes without the raised arms.
  head(c, j, p);
}

/** One raised hand, its wrist at 0, 0. */
export function wave(c: Ctx) {
  limb(c, [[0.012, 0.16], [0.004, 0.07], [0, 0]], [0.034, 0.028, 0.02], TONE.skin, TONE.skinDark);
  c.beginPath();
  bone(c, [0.014, 0.19], [0.008, 0.1], 0.043, 0.037);
  c.fillStyle = TONE.shirt;
  c.fill();
  dot(c, 0, -0.018, 0.027, TONE.skin, 0.026);
  for (const [x, y, r] of [[-0.024, -0.062, 0.0078], [-0.009, -0.073, 0.0084], [0.007, -0.072, 0.0084], [0.021, -0.061, 0.0078]] as const) stroke(c, [[x * 0.62, -0.022], [x, y]], r * 2, TONE.skin, 0);
  stroke(c, [[0.016, -0.004], [0.036, -0.03]], 0.0165, TONE.skin, 0);
}
