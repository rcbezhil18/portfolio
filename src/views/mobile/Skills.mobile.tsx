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

export function SkillsMobile() {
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
    <div className="mobile-container arch-enter space-y-6 pt-5">
      <header className="space-y-1.5 border-b border-[var(--border-hairline)] pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-link)]">
          Technical Matrix
        </p>
        <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
          Skills &amp; Production Stack
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          Organized by domain and linked to shipped systems rather than arbitrary percentage scores.
        </p>
      </header>

      <div className="mobile-scroll-strip">
        <button
          type="button"
          onClick={() => setSelectedDomain("all")}
          className={`mobile-scroll-card inline-flex min-h-[40px] items-center rounded-lg border px-3 text-xs font-medium ${
            selectedDomain === "all"
              ? "border-[var(--accent-primary)] bg-[var(--bg-subtle)] text-[var(--text-primary)]"
              : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
          }`}
        >
          All
        </button>
        {skillGroups.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setSelectedDomain(g.id)}
            className={`mobile-scroll-card inline-flex min-h-[40px] items-center rounded-lg border px-3 text-xs font-medium ${
              selectedDomain === g.id
                ? "border-[var(--accent-primary)] bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
            }`}
          >
            {g.title}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {visibleGroups.map((group) => (
          <section key={group.id} className="space-y-3 border-t border-[var(--border-strong)] pt-4">
            <div className="space-y-1">
              <h2 className="font-display text-lg font-medium text-[var(--text-primary)]">
                {group.title}
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">{group.summary}</p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {group.items.map((item) => (
                <div key={item.name} className="atelier-panel space-y-2 p-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-sm font-medium text-[var(--text-primary)]">
                      {item.name}
                    </h3>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      {item.context}
                    </span>
                  </div>
                  {item.projects.length > 0 && (
                    <div className="flex flex-wrap gap-1 border-t border-[var(--border-hairline)] pt-2">
                      {item.projects.map((p) => (
                        <Link key={p.id} href={getProjectHref(p.id)} className="atelier-tag">
                          {p.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="space-y-3 border-t border-[var(--border-hairline)] pt-6">
        <h2 className="font-display text-lg font-medium text-[var(--text-primary)]">
          Algorithmic Problem Solving
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {bundle.competitive.map((metric) => (
            <div key={metric.id} className="atelier-panel space-y-3 p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">{metric.platform}</p>
                  <p className="font-display text-2xl font-medium tabular-nums text-[var(--text-primary)]">
                    {metric.headlineValue}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">{metric.headlineLabel}</p>
                </div>
                <span className="atelier-award-badge">{metric.percentileOrBadge}</span>
              </div>

              {metric.profileUrl && (
                <a
                  href={metric.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 font-mono text-xs text-[var(--accent-link)]"
                >
                  <span>Verify live profile</span>
                  <Icons.ArrowUpRight size={12} />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
