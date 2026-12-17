import { flushSync } from "react-dom";
import { canAnimate, prefersStill } from "./env";

/**
 * Opens or closes something in the page flow. The layout changes once; whatever
 * sits below then glides to its new place with a transform.
 */
export function flipBelow(el: HTMLElement, change: () => void) {
  if (prefersStill() || !canAnimate()) return change();
  const below: HTMLElement[] = [];
  for (let node: HTMLElement | null = el; node && node !== document.body; node = node.parentElement) {
    for (let next = node.nextElementSibling; next; next = next.nextElementSibling) {
      if (next instanceof HTMLElement && getComputedStyle(next).position !== "fixed") below.push(next);
    }
  }
  const limit = window.innerHeight * 1.5;
  const before = below.map((n) => n.getBoundingClientRect().top);
  flushSync(change);
  below.forEach((n, i) => {
    const now = n.getBoundingClientRect().top;
    const dy = before[i] - now;
    if (Math.abs(dy) < 1 || Math.min(before[i], now) > limit) return;
    n.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], {
      duration: 380,
      easing: "cubic-bezier(0.3, 0.7, 0.2, 1)",
    });
  });
}
