"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import type { SkillCategory } from "@/types/portfolio";
import { Icons } from "@/components/shared/BrandIcons";

const SKILL_TABS: Array<{ id: "all" | SkillCategory; label: string }> = [
  { id: "all", label: "All" },
  { id: "languages", label: "Languages" },
  { id: "frontend-3d", label: "Frontend" },
  { id: "backend-cloud", label: "Backend" },
  { id: "applied-ai", label: "Applied AI" },
  { id: "security-qa", label: "QA & Sec" },
];

export function SkillsMobile() {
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
    <div className="mobile-container space-y-5 pt-5">
      <header className="space-y-1.5">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
          {bundle.skills.length} Verified Skills
        </p>
        <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          Technical Matrix
        </h1>
      </header>

      <div className="mobile-scroll-strip pb-1">
        {SKILL_TABS.map((tab) => {
          const active = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedCategory(tab.id)}
              className={`mobile-scroll-card mobile-touch-target inline-flex items-center rounded-full px-4 text-xs font-semibold ${
                active
                  ? "bg-[var(--accent-btn)] text-[var(--accent-btn-text)]"
                  : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {filtered.map((skill) => (
          <div key={skill.id} className="bezel-outer">
            <div className="bezel-inner space-y-2.5 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-[var(--accent-secondary)]">
                  {skill.categoryLabel}
                </span>
                <span className="font-mono text-xs font-bold tabular-nums text-[var(--accent-primary)]">
                  {skill.proficiency}%
                </span>
              </div>
              <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                {skill.name}
              </h2>
              <div
                role="progressbar"
                aria-label={`${skill.name} proficiency`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={skill.proficiency}
                className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-recessed)]"
              >
                <div
                  className="h-full rounded-full bg-[var(--accent-primary)]"
                  style={{ width: `${skill.proficiency}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span>{skill.levelLabel}</span>
                <span>{skill.years}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Link
        href="/certifications"
        className="mobile-touch-target flex items-center justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-semibold text-[var(--text-primary)]"
      >
        <span>Browse {bundle.certifications.length} Verified Certifications</span>
        <Icons.ArrowRight size={15} className="text-[var(--accent-primary)]" />
      </Link>
    </div>
  );
}
