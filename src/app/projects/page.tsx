import type { Metadata } from "next";
import ProjectsClient from "@/components/views/ProjectsClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata, SITE_URL } from "@/lib/seo";
import { CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { visualOf } from "@/data/project-visuals";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects by Ezhilarasan M: React, Next.js and AI",
  description:
    "Live projects by full-stack developer Ezhilarasan M (Ezhil): Alamaari Interiors, Medflix, Signify, Annapoorna Mithai, FACES, ExamSeat and Crackers Falls.",
  path: "/projects",
  keywords: ["React projects", "Next.js projects", "Firebase projects", "Medflix", "Signify", "ExamSeat"],
});

const PROJECTS_LIST_JSON_LD: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Projects by Ezhilarasan M (Ezhil)",
  url: `${SITE_URL}/projects`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: CURATED_PROJECTS.map((p, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: visualOf(p).name,
      url: `${SITE_URL}/projects/${p.id}`,
    })),
  },
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={PROJECTS_LIST_JSON_LD} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />
      <ProjectsClient initialProjects={CURATED_PROJECTS} />
    </>
  );
}
