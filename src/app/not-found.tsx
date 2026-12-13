"use client";

import React from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import { ActionPill, Icons } from "@/components/shared/BrandIcons";

export default function NotFoundPage() {
  const { setCommandPaletteOpen } = useAppRuntime();

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-6 py-24 text-center space-y-6">
      <span className="rounded-full border border-[var(--accent-soft-border)] bg-[var(--accent-soft-bg)] px-4 py-1 font-mono text-xs font-semibold text-[var(--accent-secondary)]">
        HTTP 404 · Route Not Found
      </span>

      <h1 className="font-display text-4xl font-bold text-[var(--text-primary)]">
        This page could not be located on ezhil.tech
      </h1>

      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
        The URL may have changed during the Portfolio 2.0 redesign. Explore projects, resume, or press Command Search below.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link href="/">
          <ActionPill>Back to Home</ActionPill>
        </Link>
        <button
          type="button"
          onClick={() => setCommandPaletteOpen(true)}
          className="mobile-touch-target inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
        >
          <Icons.MagnifyingGlass size={16} />
          <span>Search Portfolio</span>
        </button>
      </div>
    </div>
  );
}
