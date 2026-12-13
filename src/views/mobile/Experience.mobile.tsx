"use client";

import React, { useMemo, useState } from "react";
import { useAppRuntime } from "@/lib/viewport";
import type { ExperienceType } from "@/types/portfolio";

const EXP_FILTERS: Array<{ id: "all" | ExperienceType; label: string }> = [
  { id: "all", label: "All" },
  { id: "internship", label: "Internship" },
  { id: "education", label: "Education" },
  { id: "hackathon", label: "CTF & Hack" },
  { id: "competition", label: "Tech Expo" },
  { id: "paper", label: "IEEE" },
  { id: "leadership", label: "Leadership" },
];

export function ExperienceMobile() {
  const { bundle } = useAppRuntime();
  const [filterType, setFilterType] = useState<"all" | ExperienceType>("all");

  const filtered = useMemo(() => {
    if (filterType === "all") return bundle.experience;
    if (filterType === "leadership") {
      return bundle.experience.filter(
        (e) => e.type === "leadership" || e.type === "peer-teaching"
      );
    }
    return bundle.experience.filter((e) => e.type === filterType);
  }, [bundle.experience, filterType]);

  return (
    <div className="mobile-container space-y-5 pt-5">
      <header className="space-y-2">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
          Journey &amp; Awards
        </p>
        <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          Experience &amp; Proof
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          {bundle.profile.bio}
        </p>
      </header>

      <div className="mobile-scroll-strip pb-1">
        {EXP_FILTERS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterType(tab.id)}
            className={`mobile-scroll-card mobile-touch-target inline-flex items-center rounded-full px-4 text-xs font-semibold ${
              filterType === tab.id
                ? "bg-[var(--accent-btn)] text-[var(--accent-btn-text)]"
                : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((item) => (
          <article key={item.id} className="bezel-outer">
            <div className="bezel-inner space-y-3 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[var(--accent-soft-bg)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[var(--accent-secondary)]">
                  {item.type}
                </span>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {item.period}
                </span>
              </div>

              <div>
                <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {item.title}
                </h2>
                <p className="text-xs font-medium text-[var(--accent-primary)]">
                  {item.organization}
                </p>
              </div>

              {item.highlight && (
                <span className="inline-block rounded-full border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--status-live-text)]">
                  {item.highlight}
                </span>
              )}

              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.description}
              </p>

              {item.evidenceImage && (
                <img
                  src={item.evidenceImage}
                  alt={`${item.title} verification evidence`}
                  decoding="async"
                  className="aspect-[16/10] w-full rounded-xl border border-[var(--border-hairline)] object-cover"
                />
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
