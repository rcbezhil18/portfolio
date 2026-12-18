import type { Metadata } from "next";
import EducationClient from "@/components/views/EducationClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { CURATED_EDUCATION } from "@/data/curated-v1-seed";

export const metadata: Metadata = buildPageMetadata({
  title: "Education",
  description:
    "Ezhilarasan M (Ezhil) studies B.E. Computer Science and Engineering at Ramco Institute of Technology, Rajapalayam, from 2024 to 2028. Courses, prizes and certificates along the way.",
  path: "/education",
  keywords: ["Ramco Institute of Technology", "RIT Rajapalayam", "B.E. CSE"],
});

export default function EducationPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Education", path: "/education" },
        ])}
      />
      <EducationClient initialEducation={CURATED_EDUCATION} />
    </>
  );
}
