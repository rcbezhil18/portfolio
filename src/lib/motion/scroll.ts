import type Lenis from "lenis";
import { prefersStill } from "./env";

let lenis: Lenis | null = null;
let locks = 0;

export function setLenis(next: Lenis | null) {
  lenis = next;
  if (locks > 0) lenis?.stop();
}

/** Stop the page behind a menu or dialog. Returns the release function. */
export function lockScroll(): () => void {
  locks += 1;
  lenis?.stop();
  document.documentElement.style.overflowY = "hidden";
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks -= 1;
    if (locks === 0) {
      document.documentElement.style.overflowY = "";
      lenis?.start();
    }
  };
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { duration: 1.4 });
  else window.scrollTo({ top: 0, behavior: prefersStill() ? "auto" : "smooth" });
}
