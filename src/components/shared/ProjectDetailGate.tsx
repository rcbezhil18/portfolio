"use client";

import React from "react";
import { DualView } from "@/components/shared/DualView";
import { ProjectDetailDesktop } from "@/views/desktop/ProjectDetail.desktop";
import { ProjectDetailMobile } from "@/views/mobile/ProjectDetail.mobile";

export function ProjectDetailGate({ projectId }: { projectId: string }) {
  return (
    <DualView
      desktop={<ProjectDetailDesktop projectId={projectId} />}
      mobile={<ProjectDetailMobile projectId={projectId} />}
    />
  );
}
