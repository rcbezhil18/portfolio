import React from "react";
import { DualView } from "@/components/shared/DualView";
import { SkillsDesktop } from "@/views/desktop/Skills.desktop";
import { SkillsMobile } from "@/views/mobile/Skills.mobile";

export default function SkillsPage() {
  return <DualView desktop={<SkillsDesktop />} mobile={<SkillsMobile />} />;
}
