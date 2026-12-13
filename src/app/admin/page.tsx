import React from "react";
import { DualView } from "@/components/shared/DualView";
import { AdminDesktop } from "@/views/desktop/Admin.desktop";
import { AdminMobile } from "@/views/mobile/Admin.mobile";

export default function AdminPage() {
  return <DualView desktop={<AdminDesktop />} mobile={<AdminMobile />} />;
}
