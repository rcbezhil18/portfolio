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
  { id: "security-qa", label: "QA & security" },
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
    <div className="mobile-container arch-enter space-y-5 pt-5">
      <header className="space-y-1.5 border-b border-[var(--border-hairline)] pb-4">
        <p className="font-mono text-xs tabular-nums text-[var(--accent-link)]">
          {bundle.skills.length} verified skills
        </p>
        <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
          Technical stack
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          Tools and engineering disciplines validated in production builds and assessments.
        </p>
      </header>

      <div
        className="mobile-scroll-strip pb-1"
        role="tablist"
        aria-label="Skill category filter"
      >
        {SKILL_TABS.map((tab) => {
          const active = selectedCategory === tab.id;
          const count =
            tab.id === "all"
              ? bundle.skills.length
              : bundle.skills.filter((s) => s.category === tab.id).length;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(tab.id)}
              className={`mobile-scroll-card inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-medium transition-colors duration-150 ${
                active
                  ? "bg-[var(--accent-btn)] text-[var(--accent-btn-text)]"
                  : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span>{tab.label}</span>
              <span className="font-mono text-[11px] tabular-nums">({count})</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {filtered.map((skill) => (
          <div key={skill.id} className="arch-card flex flex-col justify-between space-y-3 p-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {skill.categoryLabel}
                </span>
                <span className="shrink-0 font-mono text-xs font-medium tabular-nums text-[var(--accent-link)]">
                  {skill.proficiency}%
                </span>
              </div>

              <h2 className="font-display text-base font-medium leading-snug text-[var(--text-primary)]">
                {skill.name}
              </h2>
            </div>

            <div className="space-y-2">
              <div
                role="progressbar"
                aria-label={`${skill.name} proficiency`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={skill.proficiency}
                className="h-1.5 w-full overflow-hidden rounded-[4px] bg-[var(--bg-subtle)]"
              >
                <div
                  className="h-full rounded-[4px] bg-[var(--accent-primary)]"
                  style={{ width: `${skill.proficiency}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs tabular-nums text-[var(--text-muted)]">
                <span>{skill.levelLabel}</span>
                <span className="font-mono">{skill.years}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Link
        href="/certifications"
        className="arch-card flex min-h-[44px] items-center justify-between px-4 py-3 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)]"
      >
        <span>Browse {bundle.certifications.length} verified certifications</span>
        <Icons.ArrowRight size={15} className="text-[var(--accent-link)]" />
      </Link>
    </div>
  );
}
