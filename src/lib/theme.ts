import { prefersStill } from "@/lib/motion/env";

export const isDarkTheme = () => !document.documentElement.classList.contains("light-theme");

function swap() {
  const root = document.documentElement;
  const light = root.classList.toggle("light-theme");
  root.classList.toggle("dark", !light);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", light ? "#f6f1e7" : "#08060d");
  try {
    localStorage.setItem("ezhil-theme", light ? "light" : "dark");
  } catch {
    // Storage unavailable
  }
  window.dispatchEvent(new Event("ezhil:theme-change"));
}

let playing = false;

/**
 * Switches theme. A coder types the change and the sky outside his window obeys;
 * the colours swap while the scene covers the page. A tap skips ahead.
 */
export function toggleTheme() {
  if (playing) return;
  // No scene over the opening curtain, or for people who asked for less movement.
  if (prefersStill() || document.querySelector("[data-preloader]")) return swap();
  playing = true;
  const toLight = isDarkTheme();
  import("@/lib/motion/coder-scene")
    .then(({ playCoder }) => playCoder({ toLight, swap }))
    .catch(() => {
      if (isDarkTheme() === toLight) swap();
    })
    .finally(() => {
      playing = false;
    });
}
