"use client";

import { useSearchParams } from "next/navigation";
import CosmicProjectDetail from "@/components/ui/CosmicProjectDetail";

export default function DynamicProjectViewClient() {
  const params = useSearchParams();
  const id = params.get("id") ?? "";
  return <CosmicProjectDetail projectId={id} />;
}
