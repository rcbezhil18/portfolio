"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import CosmicProjectDetail from "@/components/ui/CosmicProjectDetail";

function DynamicProjectContent() {
  const params = useSearchParams();
  const id = params.get("id") ?? "";
  return <CosmicProjectDetail projectId={id} />;
}

export default function DynamicProjectViewPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto px-6 py-24 text-center text-white/50 text-sm">
          Loading case study...
        </div>
      }
    >
      <DynamicProjectContent />
    </Suspense>
  );
}
