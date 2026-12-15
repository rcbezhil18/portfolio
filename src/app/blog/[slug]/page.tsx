import type { Metadata } from "next";
import { CURATED_BLOGS } from "@/data/curated-v1-seed";
import CosmicBlogDetail from "@/components/ui/CosmicBlogDetail";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata, OWNER_DISPLAY, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return CURATED_BLOGS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = CURATED_BLOGS.find((b) => b.slug === slug);
  if (!blog) {
    return buildPageMetadata({
      title: "Technical Article",
      description: "Engineering write-up by Ezhilarasan M (Ezhil) on ezhil.tech.",
      path: `/blog/${slug}`,
      type: "article",
    });
  }
  return buildPageMetadata({
    title: blog.title.slice(0, 62),
    description: blog.excerpt.slice(0, 158),
    path: `/blog/${blog.slug}`,
    keywords: blog.tags,
    type: "article",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = CURATED_BLOGS.find((b) => b.slug === slug) ?? null;

  return (
    <>
      {blog && (
        <>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: blog.title,
              description: blog.excerpt,
              keywords: blog.tags.join(", "),
              datePublished: "2026-12-01T09:00:00+05:30",
              dateModified: "2026-12-15T19:45:00+05:30",
              url: `${SITE_URL}/blog/${blog.slug}`,
              image: `${SITE_URL}/og-image.png`,
              author: {
                "@type": "Person",
                "@id": `${SITE_URL}/#person`,
                name: OWNER_DISPLAY,
              },
              publisher: {
                "@type": "Person",
                "@id": `${SITE_URL}/#person`,
                name: OWNER_DISPLAY,
              },
            }}
          />
          <JsonLd
            data={buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Articles", path: "/blog" },
              { name: blog.title, path: `/blog/${blog.slug}` },
            ])}
          />
        </>
      )}
      <CosmicBlogDetail slug={slug} initialBlog={blog} />
    </>
  );
}
