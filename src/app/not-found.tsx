"use client";

import React from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import { ActionButton, Icons } from "@/components/shared/BrandIcons";

export default function NotFoundPage() {
  const { setCommandPaletteOpen } = useAppRuntime();

  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <div className="arch-card arch-enter flex flex-col items-center p-10 text-center space-y-6">
        <span className="arch-tag">HTTP 404 · Route not found</span>

        <h1 className="font-display text-3xl font-medium text-[var(--text-primary)]">
          This page could not be located on ezhil.tech
        </h1>

        <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
          The URL may have moved during the architectural redesign. Return home, inspect projects, or open command search below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link href="/">
            <ActionButton variant="primary">Back to home</ActionButton>
          </Link>
          <button
            type="button"
            onClick={() => setCommandPaletteOpen(true)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
          >
            <Icons.MagnifyingGlass size={16} />
            <span>Search portfolio</span>
          </button>
        </div>
      </div>
    </div>
  );
}
