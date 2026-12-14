"use client";

import React from "react";
import { useAppRuntime } from "@/lib/viewport";

interface DualViewProps {
  desktop: React.ReactNode;
  mobile: React.ReactNode;
}

/**
 * Splits rendering strictly between dedicated Desktop (>=1024px) and Mobile (<1024px) codebases.
 * Keeps a stable wrapper element across SSR and hydration so desktop views do not remount or
 * replay entrance animations once mounted.
 */
export function DualView({ desktop, mobile }: DualViewProps) {
  const { mounted, viewport } = useAppRuntime();

  return (
    <div className={!mounted ? "dual-desktop-ssr-only" : "contents"}>
      {mounted && viewport === "mobile" ? mobile : desktop}
    </div>
  );
}
