import React from "react";
import { DualView } from "@/components/shared/DualView";
import { LegalDesktop } from "@/views/desktop/Legal.desktop";
import { LegalMobile } from "@/views/mobile/Legal.mobile";

export default function CookiesPage() {
  return <DualView desktop={<LegalDesktop kind="cookies" />} mobile={<LegalMobile kind="cookies" />} />;
}
