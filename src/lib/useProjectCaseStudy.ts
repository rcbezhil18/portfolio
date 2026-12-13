"use client";

import { useEffect, useState } from "react";
import { useAppRuntime } from "@/lib/viewport";
import { fetchSingleProject } from "@/lib/firestore-service";
import type { ProjectItem } from "@/types/portfolio";

export function useProjectCaseStudy(projectId: string) {
  const { bundle } = useAppRuntime();
  const fromBundle = bundle.projects.find((p) => p.id === projectId) ?? null;

  const [fetched, setFetched] = useState<{
    id: string;
    item: ProjectItem | null;
  } | null>(null);

  useEffect(() => {
    if (fromBundle || !projectId) return;
    let cancelled = false;
    fetchSingleProject(projectId).then((item) => {
      if (!cancelled) {
        setFetched({ id: projectId, item });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [fromBundle, projectId]);

  const resolved = fromBundle ?? (fetched?.id === projectId ? fetched.item : null);
  const loading = Boolean(projectId) && !fromBundle && fetched?.id !== projectId;

  return { resolved, loading };
}
