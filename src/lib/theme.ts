import { prefersStill } from "@/lib/motion/env";

export const isDarkTheme = () => !document.documentElement.classList.contains("light-theme");

function wear(light: boolean) {
  const root = document.documentElement;
  root.classList.toggle("light-theme", light);
  root.classList.toggle("dark", !light);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", light ? "#f6f1e7" : "#08060d");
}

/** The saved theme once more, after React has settled: it also colours the phone's own bars, and the not-found page needs it. */
export function keepTheme() {
  try {
    wear(localStorage.getItem("ezhil-theme") === "light");
  } catch {
    // Storage unavailable
  }
}

function swap() {
  const light = isDarkTheme();
  wear(light);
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
