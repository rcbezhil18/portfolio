import type { MetadataRoute } from "next";
import { CURATED_CERTIFICATES, CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { DESIGN_ONLY } from "@/data/project-visuals";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

/** Change this when the words or pictures of the site change. Google uses it only while it stays true. */
const UPDATED = new Date("2026-12-18");

const at = (path: string) => `${SITE_URL}${path}`;
const webp = (image: string) => image.replace(/\.png$/, ".webp");

export default function sitemap(): MetadataRoute.Sitemap {
  const portrait = [at("/images/ezhilarasan-portrait.jpg")];
  const pages: { path: string; images?: string[] }[] = [
    { path: "", images: portrait },
    { path: "/about", images: portrait },
    { path: "/projects", images: CURATED_PROJECTS.map((p) => at(webp(p.image))) },
    ...CURATED_PROJECTS.map((p) => ({ path: `/projects/${p.id}`, images: [p.image, ...p.gallery.slice(1)].map((i) => at(webp(i))) })),
    { path: "/design", images: DESIGN_ONLY.map((d) => at(d.image)) },
    { path: "/resume" },
    { path: "/contact" },
    { path: "/skills" },
    { path: "/certifications", images: CURATED_CERTIFICATES.map((c) => at(c.previewUrl)) },
    { path: "/education" },
    { path: "/gallery" },
    { path: "/privacy" },
    { path: "/terms" },
    { path: "/cookies" },
    { path: "/refund-policy" },
  ];
  return pages.map((p) => ({ url: at(p.path), lastModified: UPDATED, images: p.images }));
}
