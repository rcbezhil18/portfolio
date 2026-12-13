import React from "react";
import { DualView } from "@/components/shared/DualView";
import { ContactDesktop } from "@/views/desktop/Contact.desktop";
import { ContactMobile } from "@/views/mobile/Contact.mobile";

export default function ContactPage() {
  return <DualView desktop={<ContactDesktop />} mobile={<ContactMobile />} />;
}
