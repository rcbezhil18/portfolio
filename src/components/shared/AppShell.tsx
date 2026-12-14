"use client";

import React from "react";
import { DualView } from "@/components/shared/DualView";
import { MotionProvider } from "@/components/shared/MotionPrimitives";
import { DesktopShell } from "@/components/desktop/DesktopShell";
import { MobileShell } from "@/components/mobile/MobileShell";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <DualView
        desktop={<DesktopShell>{children}</DesktopShell>}
        mobile={<MobileShell>{children}</MobileShell>}
      />
    </MotionProvider>
  );
}
