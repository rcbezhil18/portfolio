import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LIGHTS, nextLight } from "@/lib/motion/light";
import { DEPLOY, END, ENTER, LEAVE, SCRIPT, SWAP } from "@/lib/motion/coder-scene";
import { nameOf } from "@/lib/motion/route-names";
import { isDarkTheme, toggleTheme } from "@/lib/theme";

// Node 25+ defines an unbacked global localStorage stub without --localstorage-file.
if (typeof globalThis.localStorage?.getItem !== "function") {
  let store: Record<string, string> = {};
  const memoryStorage: Storage = {
    get length() {
      return Object.keys(store).length;
    },
    clear() {
      store = {};
    },
    getItem(key: string) {
      return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null;
    },
    key(index: number) {
      return Object.keys(store)[index] ?? null;
    },
    removeItem(key: string) {
      delete store[key];
    },
    setItem(key: string, value: string) {
      store[key] = String(value);
    },
  };
  Object.defineProperty(window, "localStorage", {
    value: memoryStorage,
    configurable: true,
    writable: true,
  });
  Object.defineProperty(globalThis, "localStorage", {
    value: memoryStorage,
    configurable: true,
    writable: true,
  });
}

const root = document.documentElement;

afterEach(() => {
  localStorage.clear();
  root.classList.remove("light-theme", "dark");
  delete root.dataset.light;
});

describe("stage lights", () => {
  it("gives every opening a different light and then starts again", () => {
    const seen = Array.from({ length: LIGHTS }, () => {
      nextLight();
      return root.dataset.light;
    });
    expect(new Set(seen).size).toBe(LIGHTS);
    nextLight();
    expect(root.dataset.light).toBe(seen[0]);
    expect(localStorage.getItem("ezhil-light")).toBe(seen[0]);
  });

  it("keeps the colour list, the counter and the first-paint script in step", () => {
    const css = readFileSync("src/styles/cloth.css", "utf8");
    const colours = [...css.matchAll(/\[data-light="(\d)"\] \{ --light: (#\w{6})/g)];
    expect(colours).toHaveLength(LIGHTS);
    expect(new Set(colours.map((m) => m[2])).size).toBe(LIGHTS);
    expect(readFileSync("public/theme-init.js", "utf8")).toContain(`% ${LIGHTS}`);
  });
});

describe("theme change", () => {
  it("switches at once, without the coder scene, when motion is off", () => {
    const heard = vi.fn();
    window.addEventListener("ezhil:theme-change", heard);
    expect(isDarkTheme()).toBe(true);
    toggleTheme();
    expect(isDarkTheme()).toBe(false);
    expect(localStorage.getItem("ezhil-theme")).toBe("light");
    toggleTheme();
    expect(isDarkTheme()).toBe(true);
    expect(heard).toHaveBeenCalledTimes(2);
    expect(document.querySelector(".coder-scene")).toBeNull();
    window.removeEventListener("ezhil:theme-change", heard);
  });
});

describe("page names", () => {
  it("has a word for every page in the menu and for single projects", () => {
    const menu = readFileSync("src/components/layout/SiteMenu.tsx", "utf8") + readFileSync("src/components/layout/Footer.tsx", "utf8");
    const pages = [...menu.matchAll(/href: "(\/[^"]*)"/g)].map((m) => m[1]);
    expect(pages.length).toBeGreaterThan(12);
    for (const page of pages) expect(nameOf(page), page).not.toBe("ezhil.tech");
    expect(nameOf("/projects/medflix?from=home")).toBe("Case study");
    expect(nameOf("/contact?intent=hire")).toBe("Contact");
  });
});

describe("the coder's script", () => {
  it("types the theme it is bringing in and ends with a deploy", () => {
    for (const [theme, script] of Object.entries(SCRIPT)) {
      expect(script.to).toBe(theme);
      expect(script.from).not.toBe(theme);
      expect(script.lines.at(-1)).toBe("deploy(theme);");
    }
    expect(ENTER).toBeLessThan(DEPLOY);
    expect(DEPLOY).toBeLessThan(SWAP);
    expect(SWAP).toBeLessThan(LEAVE);
    expect(END).toBeLessThan(3600);
  });
});
