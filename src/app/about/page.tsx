import type { Metadata } from "next";
import AboutClient from "@/components/views/AboutClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata, buildProfileJsonLd } from "@/lib/seo";
import {
  CURATED_BIO,
  CURATED_CERTIFICATES,
  CURATED_PROJECTS,
} from "@/data/curated-v1-seed";

export const metadata: Metadata = buildPageMetadata({
  title: "About Ezhilarasan M (Ezhil), Full-Stack Developer",
  description:
    "Who Ezhilarasan M (Ezhil) is: a full-stack developer from Sivakasi and a third-year Computer Science student at Ramco Institute of Technology, Rajapalayam.",
  path: "/about",
  type: "profile",
  keywords: ["Ramco Institute of Technology", "RIT Rajapalayam", "Sivakasi"],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildProfileJsonLd("/about", "About Ezhilarasan M (Ezhil)")} />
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
