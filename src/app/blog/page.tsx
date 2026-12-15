import type { Metadata } from "next";
import BlogClient from "@/components/views/BlogClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata, SITE_URL } from "@/lib/seo";
import { CURATED_BLOGS } from "@/data/curated-v1-seed";

export const metadata: Metadata = buildPageMetadata({
  title: "Technical Blog & System Design | Ezhilarasan M (Ezhil)",
  description:
    "Engineering articles by Ezhilarasan M (Ezhil): MediaPipe WASM Edge AI, Cloud Firestore Security Rules, PostgreSQL Seat Allocation, and Production Backend & System Design.",
  path: "/blog",
  keywords: ["System Design", "Firestore Security Rules", "MediaPipe WASM", "PostgreSQL"],
});

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Ezhilarasan M (Ezhil) Technical Blog",
          url: `${SITE_URL}/blog`,
          blogPost: CURATED_BLOGS.map((b) => ({
            "@type": "BlogPosting",
            headline: b.title,
            description: b.excerpt,
            url: `${SITE_URL}/blog/${b.slug}`,
          })),
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Articles", path: "/blog" },
        ])}
      />
      <BlogClient initialBlogs={CURATED_BLOGS} />
    </>
  );
}
