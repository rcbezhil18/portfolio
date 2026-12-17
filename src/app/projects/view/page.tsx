import type { Metadata } from "next";
import React, { Suspense } from "react";
import DynamicProjectViewClient from "@/components/views/DynamicProjectViewClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Project",
  description: "A project by Ezhilarasan M (Ezhil).",
  path: "/projects/view",
  noIndex: true,
});

export default function DynamicProjectViewPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto px-6 py-24 text-center text-white/50 text-sm">
          Loading case study...
        </div>
      }
    >
      <DynamicProjectViewClient />
    </Suspense>
  );
}
