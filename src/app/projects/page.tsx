import type { Metadata } from "next";
import ProjectsClient from "@/components/views/ProjectsClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata, SITE_URL } from "@/lib/seo";
import { CURATED_PROJECTS } from "@/data/curated-v1-seed";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects & Case Studies | Ezhilarasan M (Ezhil)",
  description:
    "Explore 7 production software systems by Ezhilarasan M (Ezhil): Alamaari Interiors, Medflix (1st Prize), Signify Edge AI, Annapoorna Mithai, FACES, ExamSeat & Crackers Falls.",
  path: "/projects",
  keywords: ["Next.js Projects", "Medflix", "Signify", "ExamSeat", "Alamaari Interiors"],
});

const PROJECTS_LIST_JSON_LD: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Engineering Projects & Case Studies — Ezhilarasan M (Ezhil)",
  url: `${SITE_URL}/projects`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: CURATED_PROJECTS.map((p, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: p.title,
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
