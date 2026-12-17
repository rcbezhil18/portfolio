import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { CURATED_PROJECTS, CURATED_SKILLS } from "@/data/curated-v1-seed";
import { DESIGN_ONLY, PROJECT_VISUALS, shotOf } from "@/data/project-visuals";
import { proofOf } from "@/data/skill-proof";
import { CURTAIN_ART, TIED, opening } from "@/lib/motion/curtain";

const file = (url: string) => path.join(process.cwd(), "public", url);
const channel = (v: number) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
const light = (hex: string) =>
  [1, 3, 5]
    .map((i) => channel(parseInt(hex.slice(i, i + 2), 16) / 255))
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);

describe("project presentation", () => {
  it("has a visual and small pictures for every project and design piece", () => {
    const pieces = [...CURATED_PROJECTS.map((p) => ({ id: p.id, image: p.image })), ...DESIGN_ONLY];
    for (const { id, image } of pieces) {
      expect(PROJECT_VISUALS[id], id).toBeDefined();
      const { src, srcSet } = shotOf(image);
      expect(existsSync(file(src)), src).toBe(true);
      for (const entry of srcSet!.split(", ")) expect(existsSync(file(entry.split(" ")[0])), entry).toBe(true);
    }
  });

  it("keeps ivory text readable on every project field", () => {
    for (const [id, v] of Object.entries(PROJECT_VISUALS)) {
      const ratio = (light("#f9f5ec") + 0.05) / (light(v.field) + 0.05);
      expect(ratio, id).toBeGreaterThan(7);
    }
  });

  it("stays inside the picture budgets", () => {
    const size = (urls: string[]) => urls.reduce((n, u) => n + statSync(file(u)).size, 0) / 1024;
    expect(size(CURTAIN_ART)).toBeLessThan(80);
    expect(size(CURATED_PROJECTS.map((p) => shotOf(p.image).src))).toBeLessThan(500);
  });

  it("links skills only to projects that exist", () => {
    const pages = new Set(CURATED_PROJECTS.map((p) => `/projects/${p.id}`));
    for (const skill of CURATED_SKILLS) {
      for (const proof of proofOf(skill)) {
        if (proof.href.startsWith("/projects/")) expect(pages.has(proof.href), proof.href).toBe(true);
      }
    }
  });
});

describe("curtain", () => {
  it("opens from closed to gone, resting at the ties on the way", () => {
    expect(opening(0)).toBe(0);
    expect(opening(0.6)).toBeCloseTo(TIED, 1);
    expect(opening(1)).toBeCloseTo(1);
    for (let t = 0.01; t <= 1; t += 0.01) expect(opening(t)).toBeGreaterThanOrEqual(opening(t - 0.01));
  });
});
