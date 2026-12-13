"use client";

import React from "react";
import { useAppRuntime } from "@/lib/viewport";

interface DualViewProps {
  desktop: React.ReactNode;
  mobile: React.ReactNode;
}

/**
 * Splits rendering strictly between dedicated Desktop (>=1024px) and Mobile (<1024px) codebases.
 * Before client hydration finishes, renders the semantic Desktop node inside a CSS-gated wrapper
 * so static HTML export stays SEO-complete and hydration matches identically without flashing mobile screens.
 */
export function DualView({ desktop, mobile }: DualViewProps) {
  const { mounted, viewport } = useAppRuntime();

  if (!mounted) {
    return <div className="dual-desktop-ssr-only">{desktop}</div>;
  }

  return <>{viewport === "mobile" ? mobile : desktop}</>;
}
