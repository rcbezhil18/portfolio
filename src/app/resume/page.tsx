import type { Metadata } from "next";
import ResumeClient from "@/components/views/ResumeClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { CURATED_BIO } from "@/data/curated-v1-seed";

export const metadata: Metadata = buildPageMetadata({
  title: "Resume & CV | Ezhilarasan M (Ezhil)",
  description:
    "View, print A4, or download the engineering resume PDF of Ezhilarasan M (Ezhil) — Full-Stack Developer, B.E. CSE '28 (7.57 CGPA), AJ Solutions Intern & Role-Fit AI.",
  path: "/resume",
  keywords: ["Ezhilarasan M Resume", "Ezhil CV", "Software Engineer Resume", "ATS Resume"],
});

export default function ResumePage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resume", path: "/resume" },
        ])}
      />
      <ResumeClient initialBio={CURATED_BIO} />
    </>
  );
}
