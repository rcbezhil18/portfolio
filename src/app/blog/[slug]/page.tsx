import { CURATED_BLOGS } from "@/data/curated-v1-seed";
import CosmicBlogDetail from "@/components/ui/CosmicBlogDetail";

export function generateStaticParams() {
  return CURATED_BLOGS.map((b) => ({ slug: b.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CosmicBlogDetail slug={slug} />;
}
