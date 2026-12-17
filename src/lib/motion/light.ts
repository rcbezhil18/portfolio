/** Stage lights. The colours are listed in styles/cloth.css as html[data-light="0..6"]. */
export const LIGHTS = 7;
const KEY = "ezhil-light";

/** The colour shining now, or the one set on a section with its own light. */
export const lightOf = (el: Element = document.documentElement) =>
  getComputedStyle(el).getPropertyValue("--light").trim() || "#ffffff";

/** Each opening of the curtain gets the next colour. */
export function nextLight() {
  const root = document.documentElement;
  const next = (Number(root.dataset.light ?? 0) + 1) % LIGHTS;
  root.dataset.light = String(next);
  try {
    localStorage.setItem(KEY, String(next));
  } catch {
    // Storage unavailable
  }
}
