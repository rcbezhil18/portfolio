import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/projects/view"],
      },
      {
        userAgent: ["Googlebot", "Google-Extended", "Bingbot", "OAI-SearchBot", "PerplexityBot", "Applebot-Extended"],
        allow: ["/", "/llms.txt", "/llms-full.txt"],
        disallow: ["/admin", "/projects/view"],
      },
    ],
    sitemap: "https://ezhil.tech/sitemap.xml",
    host: "https://ezhil.tech",
  };
}
