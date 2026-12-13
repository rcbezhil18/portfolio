"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ProjectDetailGate } from "@/components/shared/ProjectDetailGate";

function DynamicProjectContent() {
  const params = useSearchParams();
  const id = params.get("id") ?? "";
  return <ProjectDetailGate projectId={id} />;
}

export default function DynamicProjectViewPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-6 py-20 text-sm text-[var(--text-muted)]">
          Loading case study...
        </div>
      }
    >
      <DynamicProjectContent />
    </Suspense>
  );
}
