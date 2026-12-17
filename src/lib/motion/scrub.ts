import { clamp } from "./env";

/**
 * Ties a callback to scroll position. Only elements near the screen are read,
 * once per frame, and only while the page is actually moving.
 */
type Range = "pin" | "through" | "enter";
interface Item {
  el: HTMLElement;
  range: Range;
  cb: (progress: number) => void;
  near: boolean;
  last: number;
}

const items = new Set<Item>();
let io: IntersectionObserver | null = null;
let frame = 0;

function progressOf(item: Item): number {
  const r = item.el.getBoundingClientRect();
  const vh = window.innerHeight;
  if (item.range === "pin") return clamp(-r.top / Math.max(1, r.height - vh));
  if (item.range === "enter") return clamp((vh - r.top) / Math.max(1, Math.min(r.height, vh)));
  return clamp((vh - r.top) / (vh + r.height));
}

function update(item: Item) {
  const p = progressOf(item);
  if (p === item.last) return;
  item.last = p;
  item.cb(p);
}

function flush() {
  frame = 0;
  for (const item of items) if (item.near) update(item);
}
function request() {
  if (!frame) frame = requestAnimationFrame(flush);
}

export function scrub(el: HTMLElement, range: Range, cb: (progress: number) => void): () => void {
  if (typeof IntersectionObserver === "undefined") return () => {};
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          for (const item of items) {
            if (item.el !== e.target) continue;
            item.near = e.isIntersecting;
            update(item);
          }
        }
      },
      { rootMargin: "25% 0px" }
    );
  }
  if (!items.size) {
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
  }
  const item: Item = { el, range, cb, near: false, last: -1 };
  items.add(item);
  io.observe(el);
  return () => {
    io?.unobserve(el);
    items.delete(item);
    if (!items.size) {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    }
  };
}
