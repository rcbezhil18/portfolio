import type { Metadata } from "next";
import EducationClient from "@/components/views/EducationClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { CURATED_EDUCATION } from "@/data/curated-v1-seed";

export const metadata: Metadata = buildPageMetadata({
  title: "Education Profile | Ezhilarasan M (Ezhil)",
  description:
    "Academic record of Ezhilarasan M (Ezhil): B.E. Computer Science & Engineering at Ramco Institute of Technology (2024–2028, 7.57 CGPA), coursework, IEEE #102259844 & awards.",
  path: "/education",
  keywords: ["Ramco Institute of Technology", "B.E. CSE", "CGPA 7.57", "IEEE 102259844"],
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
