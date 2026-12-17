import { canAnimate, clamp } from "./env";
import { BAKE, DRAW } from "./curtain-cloth";

/**
 * The curtain that opens the site. A small WebGL surface draws the cloth and the
 * result is copied to the canvas in the preloader; it is set up while the still
 * picture of the closed curtain is showing. Without WebGL the two halves of the still
 * picture slide apart instead.
 */

/** 0 closed, TIED held at the sides, 1 gone. */
export const TIED = 0.72;
/** Length of the first opening, in ms. */
export const TOTAL = 2350;
export const CURTAIN_ART = ["/stage/pearl-l.webp", "/stage/pearl-s.webp"];

export interface Look {
  /** stage light on the inner edge */
  light?: string;
  glow?: number;
}

/** Edge of the cloth at rail, tie and hem: 0 is the middle, 1 the side wall. */
const EDGE = [0.1, 0.8, 0.64];
/** Height of the tie, 0 to 1. */
const TIE = 0.6;
const MAX_PIXELS = 1.3e6;

interface Press {
  canvas: HTMLCanvasElement;
  gl: WebGLRenderingContext;
  draw: WebGLProgram;
  bake: WebGLProgram;
  at: Record<string, WebGLUniformLocation | null>;
  folds: Map<number, WebGLTexture>;
}

let press: Press | null = null;
let setup: Promise<boolean> | null = null;
/** Lowered on slow devices: a slightly softer picture beats a stutter. */
let quality = 1;
let [drawn, slow] = [0, 0];

/** Counts late frames while the cloth is moving, however it is being moved. */
function keepPace() {
  const now = performance.now();
  const gap = now - drawn;
  if (gap < 4) return; // a second curtain in the same frame
  drawn = now;
  if (gap > 60) return; // it was resting
  slow = gap > 24 ? slow + 1 : Math.max(0, slow - 0.25);
  if (slow > 5 && quality > 0.6) {
    quality *= 0.8;
    slow = 0;
  }
}

function program(gl: WebGLRenderingContext, fragment: string) {
  const make = (type: number, source: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return s;
  };
  const p = gl.createProgram()!;
  gl.attachShader(p, make(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}"));
  gl.attachShader(p, make(gl.FRAGMENT_SHADER, fragment));
  gl.bindAttribLocation(p, 0, "a");
  gl.linkProgram(p);
  return p;
}

/** Gets the cloth ready. Resolves false where WebGL is missing. */
export function warm(): Promise<boolean> {
  setup ??= (async () => {
    if (!canAnimate() || typeof WebGLRenderingContext === "undefined") return false;
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      depth: false,
      powerPreference: "high-performance",
      // No graphics chip: the sliding picture is smoother than a struggling drawing.
      failIfMajorPerformanceCaveat: true,
    });
    if (!gl) return false;
    const draw = program(gl, DRAW);
    const bake = program(gl, BAKE);
    // Let the driver compile in the background where it can.
    const wait = gl.getExtension("KHR_parallel_shader_compile");
    if (wait) {
      for (let i = 0; i < 80; i++) {
        if (gl.getProgramParameter(draw, wait.COMPLETION_STATUS_KHR) && gl.getProgramParameter(bake, wait.COMPLETION_STATUS_KHR)) break;
        await new Promise((r) => setTimeout(r, 25));
      }
    }
    if (!gl.getProgramParameter(draw, gl.LINK_STATUS) || !gl.getProgramParameter(bake, gl.LINK_STATUS)) return false;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const at = Object.fromEntries(["F", "R", "H", "P", "W", "K", "N", "S", "Y", "L"].map((n) => [n, gl.getUniformLocation(draw, n)]));
    press = { canvas, gl, draw, bake, at, folds: new Map() };
    // A phone can take the graphics chip back at any time; start over next time.
    canvas.addEventListener("webglcontextlost", () => {
      press = null;
      setup = null;
    });
    return true;
  })().catch(() => false);
  return setup;
}

/** The fold picture for a given number of folds, made on first use. */
function foldsOf({ gl, bake, folds }: Press, n: number) {
  const have = folds.get(n);
  if (have) return have;
  const [w, h] = [1024, 512];
  const texture = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  for (const [key, value] of [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
  ])
    gl.texParameteri(gl.TEXTURE_2D, key, value);
  const target = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, target);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
  gl.viewport(0, 0, w, h);
  gl.useProgram(bake);
  gl.uniform2f(gl.getUniformLocation(bake, "R"), w, h);
  gl.uniform1f(gl.getUniformLocation(bake, "N"), n);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.deleteFramebuffer(target);
  folds.set(n, texture);
  return texture;
}

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255 || 0);

function paint(canvas: HTMLCanvasElement, w: number, h: number, p: number, swing: number, look: Required<Look>): boolean {
  if (!press || press.gl.isContextLost()) return false;
  const { gl, at, canvas: plate } = press;
  keepPace();
  const scale = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELS / (w * h))) * quality;
  const [pw, ph] = [Math.max(1, Math.round(w * scale)), Math.max(1, Math.round(h * scale))];
  const ink = canvas.getContext("2d");
  if (!ink) return false;
  if (canvas.width !== pw || canvas.height !== ph) {
    canvas.width = pw;
    canvas.height = ph;
  }
  if (plate.width < pw) plate.width = pw;
  if (plate.height < ph) plate.height = ph;

  const n = w < 640 ? 5 : 10;
  const texture = foldsOf(press, n);
  gl.viewport(0, plate.height - ph, pw, ph);
  gl.useProgram(press.draw);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.uniform1i(at.F, 0);
  gl.uniform2f(at.R, pw, ph);
  gl.uniform1f(at.H, plate.height);
  gl.uniform1f(at.P, p);
  gl.uniform1f(at.W, swing);
  gl.uniform1f(at.K, scale * clamp(w / 900, 0.6, 1));
  gl.uniform1f(at.N, n);
  gl.uniform3fv(at.S, EDGE);
  gl.uniform1f(at.Y, TIE);
  const [r, g, b] = rgb(look.light);
  gl.uniform4f(at.L, r, g, b, look.glow * clamp(p * 5));
  gl.drawArrays(gl.TRIANGLES, 0, 3);

  ink.globalCompositeOperation = "copy"; // replaces what was there, in one step
  ink.drawImage(plate, 0, 0, pw, ph, 0, 0, pw, ph);
  return true;
}

/** A smooth piece of movement between two points with given speeds at each end. */
const glide = (a: number, b: number, va: number, vb: number, u: number) => {
  const [u2, u3] = [u * u, u * u * u];
  return (2 * u3 - 3 * u2 + 1) * a + (u3 - 2 * u2 + u) * va + (3 * u2 - 2 * u3) * b + (u3 - u2) * vb;
};

/** Drawn up to the sides, held there for a breath, then away. */
export function opening(t: number) {
  const u = clamp(t);
  if (u < 0.56) return glide(0, TIED, 0, 0.13, u / 0.56);
  if (u < 0.66) return TIED + (u - 0.56) * 0.23;
  return glide(TIED + 0.023, 1, 0.078, 0.36, (u - 0.66) / 0.34);
}

export interface Curtain {
  /** Hold the cloth at one point. */
  show(p: number, swing?: number): void;
  play(path: (t: number) => number, ms: number): Promise<void>;
  stop(): void;
}

/** Takes charge of a <Curtain /> element. Call warm() first for the moving cloth. */
export function curtainOf(root: HTMLElement, options: Look = {}): Curtain {
  const canvas = root.querySelector("canvas")!;
  const halves = Array.from(root.querySelectorAll<HTMLElement>("i"));
  const look = { light: "#ffffff", glow: 0, ...options };
  let frame = 0;
  let halt: (() => void) | null = null;

  const show = (p: number, swing = 0) => {
    const [w, h] = [canvas.clientWidth, canvas.clientHeight];
    if (!w || !h) return;
    const live = paint(canvas, w, h, p, swing, look);
    if (root.hasAttribute("data-live") !== live) root.toggleAttribute("data-live", live);
    halves.forEach((half, i) => {
      half.style.transform = live ? "" : `translateX(${(i ? 1 : -1) * 101 * clamp(p / 0.9)}%)`;
    });
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    halt?.();
    halt = null;
  };

  return {
    show,
    stop,
    play(path, ms) {
      stop();
      return new Promise((done) => {
        halt = done;
        let [clock, then] = [0, 0];
        // The loose end is a weight on a spring: it lags, swings past and settles.
        let [x, v, last, pace] = [0, 0, path(0), 0];
        show(last);
        const tick = (now: number) => {
          const gap = then ? now - then : 16;
          then = now;
          // After a long pause carry on from where the cloth was instead of jumping.
          const dt = Math.min(gap, 40);
          clock += dt;
          const p = path(clock / ms);
          const speed = ((p - last) / dt) * 1000;
          const push = clamp((speed - pace) / (dt / 1000), -14, 14);
          [last, pace] = [p, speed];
          for (let i = 0; i < 4; i++) {
            const h = dt / 4000;
            v += (-46 * x - 4.4 * v - push * 0.9) * h;
            x = clamp(x + v * h, -0.13, 0.13);
          }
          show(p, x);
          if (clock < ms) frame = requestAnimationFrame(tick);
          else {
            halt = null;
            done();
          }
        };
        frame = requestAnimationFrame(tick);
      });
    },
  };
}
