"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import type { SkillCategory } from "@/types/portfolio";
import { ActionButton, Icons } from "@/components/shared/BrandIcons";

const SKILL_TABS: Array<{ id: "all" | SkillCategory; label: string }> = [
  { id: "all", label: "All tracks" },
  { id: "languages", label: "Languages & core" },
  { id: "frontend-3d", label: "Frontend & mobile" },
  { id: "backend-cloud", label: "Backend & cloud" },
  { id: "applied-ai", label: "Applied AI & ML" },
  { id: "security-qa", label: "QA & security" },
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
    <div className="desktop-container arch-enter py-12 space-y-8">
      <header className="flex items-end justify-between gap-8 border-b border-[var(--border-hairline)] pb-8">
        <div className="max-w-2xl space-y-2.5">
          <p className="font-mono text-xs font-medium text-[var(--text-muted)]">
            Technical capability matrix · <span className="tabular-nums">{bundle.skills.length}</span> verified tools
          </p>
          <h1 className="font-display text-4xl font-medium text-[var(--text-primary)]">
            Engineering stack across web, mobile, AI &amp; QA
          </h1>
          <p className="text-base text-[var(--text-secondary)]">
            Production-validated proficiency backed by live deployments, internship deliverables, and algorithmic benchmarks.
          </p>
        </div>

        <Link href="/projects" className="shrink-0">
          <ActionButton variant="secondary">Inspect projects</ActionButton>
        </Link>
      </header>

      {/* Sharp Segmented Category Tabs */}
      <div
        className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1"
        role="tablist"
        aria-label="Skill category filter"
      >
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
              className={`inline-flex items-center gap-2 rounded-[6px] px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                active
                  ? "bg-[var(--accent-btn)] text-[var(--accent-btn-text)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span>{tab.label}</span>
              <span className="font-mono tabular-nums">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-3 gap-5">
        {filtered.map((skill) => (
          <div
            key={skill.id}
            className="arch-card flex flex-col justify-between p-5 hover:border-[var(--border-strong)]"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {skill.categoryLabel}
                </span>
                <span className="arch-tag tabular-nums">{skill.years}</span>
              </div>

              <div className="mt-2.5 flex items-baseline justify-between gap-3">
                <h2 className="font-display text-base font-medium text-[var(--text-primary)]">
                  {skill.name}
                </h2>
                <span className="shrink-0 font-mono text-sm font-medium tabular-nums text-[var(--accent-link)]">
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
                className="h-1.5 w-full overflow-hidden rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
              >
                <div
                  className="h-full rounded-[4px] bg-[var(--accent-primary)]"
                  style={{ width: `${skill.proficiency}%` }}
                />
              </div>
              <p className="font-mono text-[11px] text-[var(--text-muted)]">
                Tier: {skill.levelLabel}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Engineering Credentials Banner */}
      <div className="arch-card flex items-center justify-between gap-6 p-6">
        <div className="flex items-center gap-4">
          <div className="arch-subtle flex h-11 w-11 shrink-0 items-center justify-center text-[var(--accent-link)]">
            <Icons.Cpu size={20} />
          </div>
          <div>
            <h2 className="font-display text-lg font-medium text-[var(--text-primary)]">
              Verification across {bundle.certifications.length} formal credentials
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Backed by NPTEL Elite silver/gold coursework, AWS Academy, Oracle Cloud Generative AI, and Gradious 100% Python assessment.
            </p>
          </div>
        </div>
        <Link href="/certifications" className="shrink-0">
          <ActionButton variant="primary">View credentials</ActionButton>
        </Link>
      </div>
    </div>
  );
}
