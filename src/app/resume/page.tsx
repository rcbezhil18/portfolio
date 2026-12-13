import React from "react";
import { DualView } from "@/components/shared/DualView";
import { ResumeDesktop } from "@/views/desktop/Resume.desktop";
import { ResumeMobile } from "@/views/mobile/Resume.mobile";

export default function ResumePage() {
  return <DualView desktop={<ResumeDesktop />} mobile={<ResumeMobile />} />;
}
