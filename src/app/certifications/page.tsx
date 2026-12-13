import React from "react";
import { DualView } from "@/components/shared/DualView";
import { CertificationsDesktop } from "@/views/desktop/Certifications.desktop";
import { CertificationsMobile } from "@/views/mobile/Certifications.mobile";

export default function CertificationsPage() {
  return (
    <DualView desktop={<CertificationsDesktop />} mobile={<CertificationsMobile />} />
  );
}
