import React from "react";
import { DualView } from "@/components/shared/DualView";
import { LegalDesktop } from "@/views/desktop/Legal.desktop";
import { LegalMobile } from "@/views/mobile/Legal.mobile";

export default function PrivacyPage() {
  return <DualView desktop={<LegalDesktop kind="privacy" />} mobile={<LegalMobile kind="privacy" />} />;
}
