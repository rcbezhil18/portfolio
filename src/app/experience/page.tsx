import React from "react";
import { DualView } from "@/components/shared/DualView";
import { ExperienceDesktop } from "@/views/desktop/Experience.desktop";
import { ExperienceMobile } from "@/views/mobile/Experience.mobile";

export default function ExperiencePage() {
  return <DualView desktop={<ExperienceDesktop />} mobile={<ExperienceMobile />} />;
}
