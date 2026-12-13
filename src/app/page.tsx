import React from "react";
import { DualView } from "@/components/shared/DualView";
import { HomeDesktop } from "@/views/desktop/Home.desktop";
import { HomeMobile } from "@/views/mobile/Home.mobile";

export default function HomePage() {
  return <DualView desktop={<HomeDesktop />} mobile={<HomeMobile />} />;
}
