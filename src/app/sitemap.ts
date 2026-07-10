import { MetadataRoute } from "next";
import { getProjects, getBlogs } from "@/lib/supabase";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://ezhilarasan.dev";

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
    "/contact"
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8
  }));

  try {
    // Dynamically retrieve case study and blog routes
    const projects = await getProjects();
    const projectPages = projects.map((p) => ({
      url: `${baseUrl}/projects/${p.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6
    }));

    const blogs = await getBlogs();
    const blogPages = blogs.map((b) => ({
      url: `${baseUrl}/blog/${b.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5
    }));

    return [...staticPages, ...projectPages, ...blogPages];
  } catch (e) {
    console.error("Error generating sitemap routes, returning static only:", e);
    return staticPages;
  }
}
