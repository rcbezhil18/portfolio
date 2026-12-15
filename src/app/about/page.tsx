import type { Metadata } from "next";
import AboutClient from "@/components/views/AboutClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import {
  CURATED_BIO,
  CURATED_CERTIFICATES,
  CURATED_PROJECTS,
} from "@/data/curated-v1-seed";

export const metadata: Metadata = buildPageMetadata({
  title: "About Ezhilarasan M (Ezhil) | CSE Engineer & Developer",
  description:
    "Biography, career objective, academic metrics (7.57 CGPA at RIT), AJ Solutions internship, and engineering timeline of Ezhilarasan M (Ezhil).",
  path: "/about",
  type: "profile",
  keywords: ["About Ezhilarasan M", "About Ezhil", "Ramco Institute of Technology", "AJ Solutions Intern"],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Ezhilarasan M", path: "/about" },
        ])}
      />
      <AboutClient
        initialBio={CURATED_BIO}
        initialProjectsCount={CURATED_PROJECTS.length}
        initialCertsCount={CURATED_CERTIFICATES.length}
      />
    </>
  );
}
