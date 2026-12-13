import React from "react";
import { DualView } from "@/components/shared/DualView";
import { LegalDesktop } from "@/views/desktop/Legal.desktop";
import { LegalMobile } from "@/views/mobile/Legal.mobile";

export default function TermsPage() {
  return <DualView desktop={<LegalDesktop kind="terms" />} mobile={<LegalMobile kind="terms" />} />;
}
