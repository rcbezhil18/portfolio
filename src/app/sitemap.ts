import type { MetadataRoute } from "next";
import { PROJECTS_SEED } from "@/data/portfolio-seed";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ezhil.tech";
  const lastModified = new Date("2026-12-13");

  const staticRoutes = [
    "",
    "/projects",
    "/skills",
    "/experience",
    "/certifications",
    "/resume",
    "/contact",
    "/privacy",
    "/terms",
    "/cookies",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route.startsWith("/p") ? 0.85 : 0.8,
  }));

  const projectRoutes = PROJECTS_SEED.map((project) => ({
    url: `${baseUrl}/projects/${project.id}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: project.featured ? 0.9 : 0.75,
  }));

  return [...staticRoutes, ...projectRoutes];
}
