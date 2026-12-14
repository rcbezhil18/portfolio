import { describe, expect, it } from "vitest";
import {
  HOME_EXPERTISE_PILLARS,
  buildCuratedSkillGroups,
  getCuratedHomepageCertifications,
  getCuratedHomepageProjects,
  getProjectHref,
} from "@/lib/portfolio-curation";
import {
  CERTIFICATIONS_SEED,
  PROJECTS_SEED,
  SKILLS_SEED,
} from "@/data/portfolio-seed";

describe("Homepage Curation & Taxonomy Integrity", () => {
  it("defines strictly 3 concise What I Do expertise pillars for Home", () => {
    expect(HOME_EXPERTISE_PILLARS.length).toBe(3);
  });

  it("curates strictly 7 flagship homepage projects", () => {
    const featured = getCuratedHomepageProjects(PROJECTS_SEED);
    expect(featured.length).toBe(7);
    expect(featured.map((p) => p.id)).toEqual([
      "alamaari-interiors",
      "medflix",
      "signify",
      "annapoorna-mithai",
      "faces-analytics",
      "examseat-internship",
      "crackers-falls",
    ]);
  });

  it("curates strictly 6 highlighted homepage certifications", () => {
    const highlights = getCuratedHomepageCertifications(CERTIFICATIONS_SEED);
    expect(highlights.length).toBe(6);
    expect(highlights[0].id).toBe("cert-03-swayam-aiml");
  });

  it("classifies programming languages and frontend frameworks cleanly without substring errors", () => {
    const groups = buildCuratedSkillGroups(SKILLS_SEED, PROJECTS_SEED);
    expect(groups.length).toBe(6);

    const langGroup = groups.find((g) => g.id === "languages");
    const frontendGroup = groups.find((g) => g.id === "frontend");
    const dbGroup = groups.find((g) => g.id === "databases");

    expect(langGroup).toBeDefined();
    expect(langGroup!.items.some((i) => i.name.includes("Python"))).toBe(true);
    expect(langGroup!.items.some((i) => i.name.includes("Java"))).toBe(true);

    expect(frontendGroup).toBeDefined();
    expect(frontendGroup!.items.some((i) => i.name.includes("Tailwind"))).toBe(true);
    expect(frontendGroup!.items.some((i) => i.name.includes("Next.js"))).toBe(true);

    expect(dbGroup).toBeDefined();
    expect(dbGroup!.items.some((i) => i.name.includes("SQL"))).toBe(true);
    expect(dbGroup!.items.length).toBeGreaterThanOrEqual(3);
  });

  it("resolves seeded project slugs statically and CMS additions via query view", () => {
    expect(getProjectHref("alamaari-interiors")).toBe("/projects/alamaari-interiors");
    expect(getProjectHref("custom-firestore-slug")).toBe("/projects/view?id=custom-firestore-slug");
  });
});
