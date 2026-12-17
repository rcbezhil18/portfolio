import type { Metadata } from "next";
import SkillsClient from "@/components/views/SkillsClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { CURATED_SKILLS } from "@/data/curated-v1-seed";

export const metadata: Metadata = buildPageMetadata({
  title: "Full-Stack Skills",
  description:
    "What Ezhilarasan M (Ezhil) works with: React, Next.js, TypeScript, Node.js, Firebase, PostgreSQL, Java, Python and SQL, linked to the projects that use them.",
  path: "/skills",
  keywords: ["React developer", "Next.js developer", "Firebase developer", "Java", "PostgreSQL"],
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
