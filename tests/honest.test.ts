import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { CURATED_BIO, CURATED_CERTIFICATES, CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { GENERAL_RESUME, GENERAL_RESUME_PDF_HREF } from "@/data/general-resume";
import { matchResumeToJd } from "@/lib/ai-client";
import { getChatbotResponse } from "@/lib/chatbot";

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const path = join(dir, f);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
const words = [...files("src"), "public/llms.txt", "public/llms-full.txt", "public/manifest.json"]
  .filter((f) => /\.(tsx?|css|txt|json)$/.test(f))
  .map((f) => [f, readFileSync(f, "utf8")] as const);

describe("what the site says", () => {
  it("has no articles left, and sends their old addresses to the projects", () => {
    for (const [file, text] of words) expect(/["'`/(]blog\b|technical article/i.test(text), file).toBe(false);
    expect(existsSync("src/app/blog")).toBe(false);
    const { redirects } = JSON.parse(readFileSync("firebase.json", "utf8")).hosting;
    expect(redirects).toContainEqual({ source: "/blog/**", destination: "/projects", type: 301 });
  });

  it("links to Alamaari at its own address and never prints the register number", () => {
    expect(CURATED_PROJECTS.find((p) => p.id === "alamaari-interiors")!.liveUrl).toBe("https://alamaari.com");
    for (const [file, text] of words) {
      expect(/alamaari02|alamaari\.in/.test(text), file).toBe(false);
      expect(text.includes("953624104043"), file).toBe(false);
    }
  });

  it("uses the objective of the resume and offers its PDF", () => {
    expect(CURATED_BIO.objective).toBe(GENERAL_RESUME.careerObjective);
    expect(existsSync(`public${GENERAL_RESUME_PDF_HREF}`)).toBe(true);
  });

  it("shows a real file for every certificate, each with its own ID", () => {
    for (const c of CURATED_CERTIFICATES) {
      expect(existsSync(`public${c.previewUrl}`), c.previewUrl).toBe(true);
      expect(existsSync(`public${c.downloadUrl}`), c.downloadUrl).toBe(true);
    }
    const ids = CURATED_CERTIFICATES.flatMap((c) => c.credentialId ?? []);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("lists every page in the sitemap once, with pictures that exist", () => {
    const map = sitemap();
    expect(new Set(map.map((p) => p.url)).size).toBe(map.length);
    expect(map.some((p) => p.url.endsWith("/design"))).toBe(true);
    for (const p of map) for (const i of p.images ?? []) expect(existsSync(`public${i.replace("https://ezhil.tech", "")}`), i).toBe(true);
  });

  it("answers about each project, and says when a job does not match", async () => {
    for (const name of ["Medflix", "Signify", "ExamSeat", "FACES"]) expect(getChatbotResponse(`Tell me about ${name}`).message).toContain(name);
    const prevGateway = process.env.NEXT_PUBLIC_AI_GATEWAY_URL;
    process.env.NEXT_PUBLIC_AI_GATEWAY_URL = "off";
    try {
      const far = await matchResumeToJd("We need a pastry chef who can bake and decorate cakes for weddings and parties.");
      expect(far.source).toBe("local-matcher");
      expect(far.result.matchScoreLabel).toBe("Few direct matches");
      const near = await matchResumeToJd("Looking for a developer with React, Node.js, PostgreSQL and Java.");
      expect(near.source).toBe("local-matcher");
      expect(near.result.matchScoreLabel).toBe("A good match");
    } finally {
      if (prevGateway === undefined) delete process.env.NEXT_PUBLIC_AI_GATEWAY_URL;
      else process.env.NEXT_PUBLIC_AI_GATEWAY_URL = prevGateway;
    }
  });
});
