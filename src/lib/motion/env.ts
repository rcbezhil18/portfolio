/** Small checks shared by every motion helper. Safe on the server and in tests. */
export const prefersStill = () =>
  typeof window === "undefined" ||
  typeof window.matchMedia !== "function" ||
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const hasFinePointer = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export const canAnimate = () =>
  typeof Element !== "undefined" && typeof Element.prototype.animate === "function";

/** "closed" holds every reveal back; "open" lets them play. */
export function setStage(state: "open" | "closed") {
  document.documentElement.dataset.stage = state;
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
