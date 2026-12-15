import type { Metadata } from "next";
import GalleryClient from "@/components/views/GalleryClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { CURATED_GALLERY } from "@/data/curated-v1-seed";

export const metadata: Metadata = buildPageMetadata({
  title: "Visual Gallery & Photos | Ezhilarasan M (Ezhil)",
  description:
    "Verified portrait photos, award trophies, RIT Project Expo 1st Prize, AJ Solutions internship certificate, and live UI screenshots by Ezhilarasan M (Ezhil).",
  path: "/gallery",
  keywords: ["Ezhilarasan M Photo", "Ezhil Image", "RIT Project Expo", "Certificate Gallery"],
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />
      <GalleryClient initialItems={CURATED_GALLERY} />
    </>
  );
}
