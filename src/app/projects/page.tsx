import React from "react";
import { DualView } from "@/components/shared/DualView";
import { ProjectsDesktop } from "@/views/desktop/Projects.desktop";
import { ProjectsMobile } from "@/views/mobile/Projects.mobile";

export default function ProjectsPage() {
  return <DualView desktop={<ProjectsDesktop />} mobile={<ProjectsMobile />} />;
}
