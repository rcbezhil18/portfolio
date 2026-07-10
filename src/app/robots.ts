import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/admin" // Keep administrative dashboards hidden from search indexing
    },
    sitemap: "https://ezhilarasan.dev/sitemap.xml"
  };
}
