import type { Metadata } from "next";
import SkillsClient from "@/components/views/SkillsClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { CURATED_SKILLS } from "@/data/curated-v1-seed";

export const metadata: Metadata = buildPageMetadata({
  title: "Technical Skills | Ezhilarasan M (Ezhil)",
  description:
    "Full-stack, backend, database & AI capabilities of Ezhilarasan M (Ezhil): Java, TypeScript, Python, SQL, Next.js 16, React 19, PostgreSQL, Cloud Firestore, Gemini AI & Playwright.",
  path: "/skills",
  keywords: ["Java", "TypeScript", "Next.js", "PostgreSQL", "Cloud Firestore", "MediaPipe", "Playwright"],
});

export default function SkillsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Skills", path: "/skills" },
        ])}
      />
      <SkillsClient initialSkills={CURATED_SKILLS} />
    </>
  );
}
