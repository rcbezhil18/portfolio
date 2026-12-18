import { prefersStill } from "./env";
import { DESK, coder, stroke, type Ctx, type Pose } from "./coder-figure";

/**
 * The coder hosting the chat. He sits at the right of the stage; the screen he works on is
 * ordinary HTML to his left. `mood` says what he is doing, `key` presses one key, `cheer`
 * throws his arms up.
 */
export type Mood = "idle" | "listen" | "think" | "say";

export interface ChatStage {
  mood: (next: Mood) => void;
  key: () => void;
  cheer: () => void;
  stop: () => void;
}

/** The part of his world that fits the stage, in units of his height. */
const TOP = -0.885;
const FLOOR = -0.285;

const GLYPHS = ["{", "}", ";", "( )", "<", "/>", "=", "#", "[ ]", "*"];
const PAPER = ["#e8cf7a", "#ff9fc4", "#b79bff", "#7ff0c4", "#ffffff"];

interface Bit {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  ink: string;
  glyph?: string;
  turn: number;
}

const out = (t: number) => 1 - Math.pow(1 - t, 3);

export function chatStage(canvas: HTMLCanvasElement): ChatStage {
  const c = canvas.getContext("2d") as Ctx | null;
  const idle: ChatStage = { mood: () => {}, key: () => {}, cheer: () => {}, stop: () => {} };
  if (!c) return idle;

  const still = prefersStill();
  const light = getComputedStyle(canvas).getPropertyValue("--light").trim() || "#b48cff";
  const born = performance.now();
  const pose: Pose = { near: 0.1, far: 0.1, back: 0.3, cheer: 0, blink: false, glow: 0.7 };
  let mood: Mood = "idle";
  let keys: number[] = [];
  let side = 0;
  let cheerUntil = 0;
  let restUntil = 0;
  let blinkAt = born + 2600;
  let tapAt = born + 5000;
  let bits: Bit[] = [];
  let sparkAt = 0;
  let w = 0;
  let h = 0;
  let u = 1;
  let x0 = 0;
  let last = born;
  let frame = 0;
  let turn = false;

  const size = () => {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const z = Math.min(2, window.devicePixelRatio || 1);
    // The panel grows out of the button while this runs, so ask for the layout size.
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * z);
    canvas.height = Math.round(h * z);
    c.setTransform(z, 0, 0, z, 0, 0);
    u = h / (FLOOR - TOP);
    x0 = w - 0.235 * u;
    if (still) draw(born + 3000);
  };

  const burst = () => {
    for (let i = 0; i < 26; i++) {
      const a = -Math.PI / 2 + (i / 25 - 0.5) * 2.1;
      const v = 0.12 + ((i * 37) % 11) / 70;
      bits.push({ x: x0 - 0.04 * u, y: h * 0.5, vx: Math.cos(a) * v * h * 0.011, vy: Math.sin(a) * v * h * 0.016, age: 0, life: 1250, ink: i % 5 ? PAPER[i % 5] : light, turn: i });
    }
  };

  function desk(c: Ctx) {
    // table top and its front
    c.fillStyle = "#2a1a5c";
    c.fillRect(-3, DESK + 0.02, 2.79, 0.3);
    c.fillStyle = "rgba(10,4,36,.34)";
    c.fillRect(-3, DESK + 0.02, 2.79, 0.016);
    c.beginPath();
    c.roundRect(-3, DESK, 2.83, 0.026, 0.012);
    c.fillStyle = "#8a74d8";
    c.fill();
  }

  function laptop(c: Ctx, glow: number) {
    const g = c.createRadialGradient(-0.36, DESK - 0.1, 0.01, -0.3, DESK - 0.12, 0.3);
    g.addColorStop(0, `rgba(170,205,255,${(0.46 * glow).toFixed(3)})`);
    g.addColorStop(1, "rgba(170,205,255,0)");
    c.fillStyle = g;
    c.fillRect(-0.66, DESK - 0.42, 0.62, 0.42);
    stroke(c, [[-0.415, DESK - 0.014], [-0.2, DESK - 0.01]], 0.015, "#cfc7ea", 0);
    stroke(c, [[-0.415, DESK - 0.016], [-0.468, DESK - 0.2]], 0.014, "#e9e4fa", 0);
    stroke(c, [[-0.406, DESK - 0.026], [-0.456, DESK - 0.194]], 0.005, "#8fc2ff", 0);
  }

  function draw(now: number) {
    c!.clearRect(0, 0, w, h);
    c!.lineCap = "round";
    c!.lineJoin = "round";
    const roll = still ? 1 : out(Math.min(1, Math.max(0, (now - born - 260) / 760)));
    c!.save();
    c!.translate(x0, -TOP * u);
    c!.scale(u, u);
    c!.save();
    c!.translate((1 - roll) * 0.7, 0);
    coder(c!, pose);
    c!.restore();
    desk(c!);
    laptop(c!, pose.glow);
    c!.restore();

    for (const b of bits) {
      const q = b.age / b.life;
      c!.globalAlpha = b.glyph ? Math.sin(Math.PI * q) : 1 - q * q;
      if (b.glyph) {
        c!.font = `400 ${Math.max(11, u * 0.046).toFixed(1)}px "JetBrains Mono", ui-monospace, monospace`;
        c!.fillStyle = b.ink;
        c!.fillText(b.glyph, b.x, b.y);
      } else {
        c!.save();
        c!.translate(b.x, b.y);
        c!.rotate(b.turn + b.age / 190);
        c!.fillStyle = b.ink;
        c!.fillRect(-3, -1.6, 6, 3.2 * Math.abs(Math.cos(b.age / 120 + b.turn)) + 0.6);
        c!.restore();
      }
    }
    c!.globalAlpha = 1;
  }

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(64, now - last);
    const busy = mood !== "idle" || keys.length > 0 || bits.length > 0 || now < restUntil + 400 || now - born < 1400;
    // Every second frame is enough while he only breathes.
    turn = !turn;
    if (!busy && turn) return;
    last = now;

    keys = keys.filter((k) => now - k < 110);
    const press = keys.length ? Math.sin(Math.PI * Math.min(1, (now - keys[keys.length - 1]) / 110)) : 0;
    const cheering = now < cheerUntil;
    const resting = now < restUntil && !cheering;
    const fast = mood === "think" ? 41 : 62;
    const typing = (mood === "think" || mood === "say") && !cheering && !resting;
    if (!typing && mood === "idle" && now > tapAt) {
      keys.push(now);
      side = 1 - side;
      tapAt = now + (keys.length % 2 ? 190 : 4200 + (now % 2600));
    }
    const aim = {
      near: typing ? 1.1 * Math.abs(Math.sin(now / fast)) : side ? press * 1.5 : 0.08,
      far: typing ? 1.1 * Math.abs(Math.cos(now / fast)) : side ? 0.08 : press * 1.5,
      back: cheering ? 0.75 : resting ? 0.85 : mood === "think" ? 0 : mood === "listen" ? 0.12 : mood === "say" ? 0.2 : 0.36 + 0.07 * Math.sin(now / 1300),
      cheer: cheering ? 1 : 0,
      glow: mood === "idle" ? 0.55 : 0.95,
    };
    const near = (rate: number) => 1 - Math.exp(-dt / rate);
    pose.near += (aim.near - pose.near) * near(22);
    pose.far += (aim.far - pose.far) * near(22);
    pose.back += (aim.back - pose.back) * near(130);
    pose.cheer += (aim.cheer - pose.cheer) * near(85);
    pose.glow += (aim.glow - pose.glow) * near(200);
    if (now > blinkAt + 130) blinkAt = now + 2300 + (now % 2700);
    pose.blink = now > blinkAt;

    // Code drifts from his laptop to the big screen while he works.
    if (typing && now > sparkAt) {
      sparkAt = now + (mood === "think" ? 110 : 190);
      const i = Math.floor(now / 7) % GLYPHS.length;
      bits.push({ x: x0 - 0.46 * u, y: (DESK - 0.17 - TOP) * u, vx: -0.05 - (i % 4) * 0.018, vy: -0.026 - (i % 3) * 0.016, age: 0, life: 900, ink: i % 3 ? "#cdbfff" : "#e8cf7a", glyph: GLYPHS[i], turn: 0 });
    }
    for (const b of bits) {
      b.age += dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (!b.glyph) b.vy += 0.00042 * dt;
    }
    bits = bits.filter((b) => b.age < b.life);
    draw(now);
  };

  const watch = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(size);
  watch?.observe(canvas);
  size();
  const seen = () => {
    cancelAnimationFrame(frame);
    last = performance.now();
    if (!still && !document.hidden) frame = requestAnimationFrame(tick);
  };
  document.addEventListener("visibilitychange", seen);
  seen();

  return {
    mood(next) {
      // He leans back for a moment when an answer is done.
      if (mood === "say" && next === "idle") restUntil = performance.now() + 1500;
      mood = next;
      if (next === "think" || next === "listen") restUntil = 0;
    },
    key() {
      keys.push(performance.now());
      side = 1 - side;
    },
    cheer() {
      if (still) return;
      cheerUntil = performance.now() + 1300;
      restUntil = cheerUntil + 900;
      burst();
    },
    stop() {
      cancelAnimationFrame(frame);
      watch?.disconnect();
      document.removeEventListener("visibilitychange", seen);
    },
  };
}
