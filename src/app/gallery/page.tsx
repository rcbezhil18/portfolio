import type { Metadata } from "next";
import GalleryClient from "@/components/views/GalleryClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { CURATED_GALLERY } from "@/data/curated-v1-seed";

export const metadata: Metadata = buildPageMetadata({
  title: "Photos and certificates",
  description:
    "Photos of Ezhilarasan M (Ezhil), his first prize at the RIT Project Expo 2026, the Cipher Carnival CTF win, his certificates and project screens.",
  path: "/gallery",
  keywords: ["Ezhilarasan M photo", "RIT Project Expo"],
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
