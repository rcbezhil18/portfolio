"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import {
  buildCuratedSkillGroups,
  getProjectHref,
  type CuratedSkillDomainId,
} from "@/lib/portfolio-curation";
import { Icons } from "@/components/shared/BrandIcons";
import { PageSettle, Reveal } from "@/components/shared/MotionPrimitives";

export function SkillsDesktop() {
  const { bundle } = useAppRuntime();
  const [selectedDomain, setSelectedDomain] = useState<"all" | CuratedSkillDomainId>("all");

  const skillGroups = useMemo(
    () => buildCuratedSkillGroups(bundle.skills, bundle.projects),
    [bundle.skills, bundle.projects]
  );

  const visibleGroups = useMemo(
    () =>
      selectedDomain === "all"
        ? skillGroups
        : skillGroups.filter((g) => g.id === selectedDomain),
    [selectedDomain, skillGroups]
  );

  return (
    <PageSettle className="desktop-container py-12 space-y-12">
      <header className="grid grid-cols-12 items-end gap-8 border-b border-[var(--border-hairline)] pb-8">
        <div className="col-span-8 space-y-2.5">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-link)]">
            Technical Stack &amp; Tooling Matrix
          </p>
          <h1 className="font-display text-4xl font-medium tracking-tight text-[var(--text-primary)]">
            Skills Grounded in Production Codebases
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Every technology below is tied to deployed client storefronts, internship applications,
            or verified coursework rather than arbitrary proficiency percentages.
          </p>
        </div>

        <div className="col-span-4 flex justify-end">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-link)] hover:underline"
          >
            <span>Verify in 17 projects</span>
            <Icons.ArrowRight size={13} />
          </Link>
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedDomain("all")}
          className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
            selectedDomain === "all"
              ? "border-[var(--accent-primary)] bg-[var(--bg-subtle)] text-[var(--text-primary)]"
              : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          All Categories ({skillGroups.length})
        </button>

        {skillGroups.map((g) => {
          const active = selectedDomain === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedDomain(g.id)}
              className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                active
                  ? "border-[var(--accent-primary)] bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {g.title}
            </button>
          );
        })}
      </div>

      <div className="space-y-12">
        {visibleGroups.map((group) => (
          <Reveal key={group.id}>
            <section className="grid grid-cols-12 gap-8 border-t border-[var(--border-strong)] pt-8">
              <div className="col-span-4 space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
                  {group.title}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {group.summary}
                </p>
              </div>

              <div className="col-span-8 grid grid-cols-2 gap-4">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="atelier-panel flex flex-col justify-between space-y-3 p-4"
                  >
                    <div className="space-y-1">
                      <h3 className="font-display text-base font-medium text-[var(--text-primary)]">
                        {item.name}
                      </h3>
                      <p className="font-mono text-[11px] text-[var(--text-muted)]">{item.context}</p>
                    </div>

                    {item.projects.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-2.5">
                        {item.projects.map((p) => (
                          <Link
                            key={p.id}
                            href={getProjectHref(p.id)}
                            className="atelier-tag transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-link)]"
                          >
                            {p.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        ))}
      </div>

      {/* Verified Competitive Coding Profiles */}
      <section className="border-t border-[var(--border-hairline)] pt-10 space-y-6">
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-link)]">
            Algorithmic Practice
          </p>
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            Competitive Programming Metrics
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {bundle.competitive.map((metric) => (
            <div key={metric.id} className="atelier-panel space-y-4 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-[var(--text-muted)]">{metric.platform}</p>
                  <p className="font-display text-3xl font-medium tabular-nums text-[var(--text-primary)]">
                    {metric.headlineValue}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">{metric.headlineLabel}</p>
                </div>
                <span className="atelier-award-badge">{metric.percentileOrBadge}</span>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-[var(--border-hairline)] pt-3">
                {metric.breakdown.map((b) => (
                  <div key={b.label} className="rounded-lg bg-[var(--bg-subtle)] p-2.5">
                    <p className="font-mono text-[10px] text-[var(--text-muted)]">{b.label}</p>
                    <p className="font-mono text-xs font-medium tabular-nums text-[var(--text-primary)]">
                      {b.value}
                    </p>
                  </div>
                ))}
              </div>

              {metric.profileUrl && (
                <a
                  href={metric.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-link)] hover:underline"
                >
                  <span>Verify live profile</span>
                  <Icons.ArrowUpRight size={12} />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>
    </PageSettle>
  );
}
