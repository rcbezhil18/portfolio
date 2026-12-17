import type { Metadata } from "next";
import ResumeClient from "@/components/views/ResumeClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { CURATED_BIO } from "@/data/curated-v1-seed";

export const metadata: Metadata = buildPageMetadata({
  title: "Resume of Ezhilarasan M, Full-Stack Developer",
  description:
    "Read or download the resume of Ezhilarasan M (Ezhil): full-stack developer, five live client websites, internship at AJ Solutions and NPTEL certificates.",
  path: "/resume",
  keywords: ["Ezhilarasan M resume", "Ezhil resume", "Full Stack Developer resume"],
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
