import type { Metadata } from "next";
import ResumeClient from "@/components/views/ResumeClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { CURATED_BIO } from "@/data/curated-v1-seed";

export const metadata: Metadata = buildPageMetadata({
  title: "Resume of Ezhilarasan M (Ezhil)",
  description:
    "Read or download the resume of Ezhilarasan M (Ezhil): five live websites for businesses, an internship at AJ Solutions, first prize at the RIT Project Expo and NPTEL certificates.",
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
