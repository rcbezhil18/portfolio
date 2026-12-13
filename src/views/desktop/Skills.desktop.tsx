"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import type { SkillCategory } from "@/types/portfolio";
import { ActionPill, Icons } from "@/components/shared/BrandIcons";

const SKILL_TABS: Array<{ id: "all" | SkillCategory; label: string }> = [
  { id: "all", label: "All Tracks" },
  { id: "languages", label: "Languages & Core" },
  { id: "frontend-3d", label: "Frontend & Mobile" },
  { id: "backend-cloud", label: "Backend & Cloud" },
  { id: "applied-ai", label: "Applied AI & ML" },
  { id: "security-qa", label: "QA & Security" },
];

export function SkillsDesktop() {
  const { bundle } = useAppRuntime();
  const [selectedCategory, setSelectedCategory] = useState<"all" | SkillCategory>("all");

  const filtered = useMemo(
    () =>
      selectedCategory === "all"
        ? bundle.skills
        : bundle.skills.filter((s) => s.category === selectedCategory),
    [bundle.skills, selectedCategory]
  );

  return (
    <div className="desktop-container py-14 space-y-10">
      <header className="flex items-end justify-between gap-8 border-b border-[var(--border-hairline)] pb-8">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            Technical Capability Matrix · {bundle.skills.length} Verified Tools
          </p>
          <h1 className="font-display text-4xl font-bold text-[var(--text-primary)]">
            Engineering Stack Across Web, Mobile, AI &amp; QA
          </h1>
          <p className="text-base text-[var(--text-secondary)]">
            Production-validated proficiency backed by live deployments, internship deliverables, and algorithmic benchmarks.
          </p>
        </div>

        <Link href="/projects">
          <ActionPill variant="secondary">Inspect Projects</ActionPill>
        </Link>
      </header>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill category filter">
        {SKILL_TABS.map((tab) => {
          const count =
            tab.id === "all"
              ? bundle.skills.length
              : bundle.skills.filter((s) => s.category === tab.id).length;
          const active = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[var(--accent-btn)] text-[var(--accent-btn-text)]"
                  : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-soft-border)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tab.label} <span className="ml-1 font-mono tabular-nums">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Asymmetric Tactile Grid */}
      <div className="grid grid-cols-3 gap-5">
        {filtered.map((skill) => (
          <div key={skill.id} className="bezel-outer">
            <div className="bezel-inner flex flex-col justify-between p-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-[11px] text-[var(--accent-secondary)]">
                    {skill.categoryLabel}
                  </span>
                  <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                    {skill.years}
                  </span>
                </div>

                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {skill.name}
                  </h2>
                  <span className="font-mono text-sm font-semibold tabular-nums text-[var(--accent-primary)]">
                    {skill.proficiency}%
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <div
                  role="progressbar"
                  aria-label={`${skill.name} proficiency`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={skill.proficiency}
                  className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-recessed)] border border-[var(--border-hairline)]"
                >
                  <div
                    className="h-full rounded-full bg-[var(--accent-primary)]"
                    style={{ width: `${skill.proficiency}%` }}
                  />
                </div>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  Tier: {skill.levelLabel}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Engineering Tooling Banner */}
      <div className="bezel-outer">
        <div className="bezel-inner flex items-center justify-between gap-6 p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--accent-soft-border)] bg-[var(--accent-soft-bg)] text-[var(--accent-primary)]">
              <Icons.Cpu size={24} />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Verification Across {bundle.certifications.length} Formal Credentials
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Backed by NPTEL Elite silver/gold coursework, AWS Academy, Oracle Cloud Generative AI, and Gradious 100% Python assessment.
              </p>
            </div>
          </div>
          <Link href="/certifications">
            <ActionPill>View Credentials</ActionPill>
          </Link>
        </div>
      </div>
    </div>
  );
}
