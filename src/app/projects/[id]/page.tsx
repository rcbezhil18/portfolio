import { CURATED_PROJECTS } from "@/data/curated-v1-seed";
import CosmicProjectDetail from "@/components/ui/CosmicProjectDetail";

export function generateStaticParams() {
  return CURATED_PROJECTS.map((p) => ({ id: p.id }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <CosmicProjectDetail projectId={id} />;
}
