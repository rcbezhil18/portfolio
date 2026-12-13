import React from "react";
import { PROJECTS_SEED } from "@/data/portfolio-seed";
import { ProjectDetailGate } from "@/components/shared/ProjectDetailGate";

export function generateStaticParams() {
  return PROJECTS_SEED.map((p) => ({ id: p.id }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ProjectDetailGate projectId={id} />;
}
