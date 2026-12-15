import type { MetadataRoute } from "next";
import { CURATED_BLOGS, CURATED_PROJECTS } from "@/data/curated-v1-seed";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ezhil.tech";
  const lastModified = new Date("2026-12-14");

  const staticPages = [
    { path: "", priority: 1.0, freq: "weekly" as const },
    { path: "/about", priority: 0.9, freq: "weekly" as const },
    { path: "/projects", priority: 0.9, freq: "weekly" as const },
    { path: "/skills", priority: 0.85, freq: "weekly" as const },
    { path: "/certifications", priority: 0.85, freq: "weekly" as const },
    { path: "/education", priority: 0.8, freq: "monthly" as const },
    { path: "/resume", priority: 0.9, freq: "weekly" as const },
    { path: "/blog", priority: 0.85, freq: "weekly" as const },
    { path: "/gallery", priority: 0.75, freq: "monthly" as const },
    { path: "/contact", priority: 0.85, freq: "monthly" as const },
    { path: "/privacy", priority: 0.4, freq: "yearly" as const },
    { path: "/terms", priority: 0.4, freq: "yearly" as const },
    { path: "/cookies", priority: 0.4, freq: "yearly" as const },
    { path: "/refund-policy", priority: 0.4, freq: "yearly" as const },
  ].map((entry) => ({
    url: `${baseUrl}${entry.path}`,
    lastModified,
    changeFrequency: entry.freq,
    priority: entry.priority,
  }));

  const projectPages = CURATED_PROJECTS.map((p) => ({
    url: `${baseUrl}/projects/${p.id}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const blogPages = CURATED_BLOGS.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...projectPages, ...blogPages];
}
