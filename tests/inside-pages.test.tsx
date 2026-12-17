import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CURATED_GALLERY, CURATED_PROJECTS, CURATED_SKILLS } from "@/data/curated-v1-seed";
import { MILESTONES } from "@/data/milestones";
import { PROJECT_VISUALS } from "@/data/project-visuals";
import { skillMap } from "@/data/skill-proof";

describe("skill map", () => {
  const { skills, works } = skillMap(CURATED_SKILLS);

  it("joins every skill it shows to work that is on the board", () => {
    const ends = new Set(works.map((w) => w.href));
    expect(skills.length).toBeGreaterThan(10);
    for (const s of skills) {
      expect(s.proof.length, s.name).toBeGreaterThan(0);
      for (const p of s.proof) expect(ends.has(p.href), `${s.name} to ${p.href}`).toBe(true);
    }
  });

  it("shows every project, and names short enough for a phone", () => {
    expect(works.filter((w) => w.image)).toHaveLength(CURATED_PROJECTS.length);
    for (const s of skills) expect(s.short.length, s.short).toBeLessThanOrEqual(18);
  });

  it("has a small picture for each project", () => {
    for (const id of Object.keys(PROJECT_VISUALS)) expect(existsSync(`public/projects/${id}-360.webp`), id).toBe(true);
  });
});

describe("education road", () => {
  it("shows the Project Expo certificate on the Medflix page", () => {
    const medflix = CURATED_PROJECTS.find((p) => p.id === "medflix")!;
    expect(medflix.gallery).toContain("/evidence/rit-project-expo-first-place.webp");
    for (const p of CURATED_PROJECTS) for (const img of p.gallery) expect(existsSync(`public${img}`), img).toBe(true);
  });

  it("is in order, and every picture exists", () => {
    const dates = MILESTONES.map((m) => m.at);
    expect([...dates].sort()).toEqual(dates);
    for (const m of MILESTONES) if (m.image) expect(existsSync(`public${m.image}`), m.image).toBe(true);
    expect(MILESTONES.filter((m) => m.ahead)).toHaveLength(1);
  });

  it("captions the contest photo and certificate as what they are", () => {
    const named = (file: string) => CURATED_GALLERY.find((g) => g.imageUrl.endsWith(file))?.title;
    expect(named("rit-project-expo-first-place.webp")).toMatch(/Project Expo.*Medflix/);
    // An older file name: this photo is of the contest.
    expect(named("project-expo-1st-prize.webp")).toMatch(/Cipher Carnival/);
    expect(named("ctf-1st-prize-cert.webp")).toMatch(/Cipher Carnival/);
  });
});
