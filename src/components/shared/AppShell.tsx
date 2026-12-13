"use client";

import React from "react";
import { DualView } from "@/components/shared/DualView";
import { DesktopShell } from "@/components/desktop/DesktopShell";
import { MobileShell } from "@/components/mobile/MobileShell";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="obsidian-grain no-print" aria-hidden="true" />
      <DualView
        desktop={<DesktopShell>{children}</DesktopShell>}
        mobile={<MobileShell>{children}</MobileShell>}
      />
    </>
  );
}
