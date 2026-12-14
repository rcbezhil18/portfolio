import type { MetadataRoute } from "next";
import { CURATED_BLOGS, CURATED_PROJECTS } from "@/data/curated-v1-seed";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ezhil.tech";
  const lastModified = new Date("2026-12-14");

  const staticPages = [
    "",
    "/about",
    "/projects",
    "/skills",
    "/certifications",
    "/education",
    "/resume",
    "/blog",
    "/gallery",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const projectPages = CURATED_PROJECTS.map((p) => ({
    url: `${baseUrl}/projects/${p.id}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogPages = CURATED_BLOGS.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...projectPages, ...blogPages];
}
