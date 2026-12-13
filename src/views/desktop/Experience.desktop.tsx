"use client";

import React, { useMemo, useState } from "react";
import { useAppRuntime } from "@/lib/viewport";
import type { ExperienceType } from "@/types/portfolio";
import { Icons } from "@/components/shared/BrandIcons";

const EXP_FILTERS: Array<{ id: "all" | ExperienceType; label: string }> = [
  { id: "all", label: "All Milestones" },
  { id: "internship", label: "Internships" },
  { id: "education", label: "Education" },
  { id: "hackathon", label: "Hackathons & CTF" },
  { id: "competition", label: "Tech Expos" },
  { id: "paper", label: "IEEE Research" },
  { id: "leadership", label: "Leadership & Peer Teaching" },
];

export function ExperienceDesktop() {
  const { bundle } = useAppRuntime();
  const [filterType, setFilterType] = useState<"all" | ExperienceType>("all");
  const [lightbox, setLightbox] = useState<string | null>(null);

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
    <div className="desktop-container py-14 space-y-12">
      {/* Identity & Bio Header */}
      <section className="grid grid-cols-12 gap-8 border-b border-[var(--border-hairline)] pb-10">
        <div className="col-span-8 space-y-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            Journey, Awards &amp; Academic Track Record
          </p>
          <h1 className="font-display text-4xl font-bold text-[var(--text-primary)]">
            Experience, Leadership &amp; Verified Evidence
          </h1>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {bundle.profile.bio}
          </p>
          <div className="surface-recessed rounded-2xl p-4">
            <p className="font-mono text-[11px] uppercase text-[var(--accent-secondary)]">
              Career Objective
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {bundle.profile.careerObjective}
            </p>
          </div>
        </div>

        <div className="col-span-4">
          <div className="bezel-outer h-full">
            <div className="bezel-inner flex flex-col justify-between p-5">
              <div className="space-y-3">
                <p className="font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                  Academic Profile
                </p>
                <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {bundle.profile.institution}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {bundle.profile.programme} · {bundle.profile.studyPeriod}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-[var(--border-hairline)] pt-4">
                <div className="surface-recessed rounded-xl p-3">
                  <p className="text-[11px] text-[var(--text-muted)]">CGPA</p>
                  <p className="font-display text-2xl font-bold tabular-nums text-[var(--text-primary)]">
                    {bundle.profile.cgpa}
                  </p>
                </div>
                <div className="surface-recessed rounded-xl p-3">
                  <p className="text-[11px] text-[var(--text-muted)]">IEEE Member</p>
                  <p className="font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                    #{bundle.profile.ieeeMemberId.replace(/^#/, "")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Experience type filter">
        {EXP_FILTERS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={filterType === tab.id}
            onClick={() => setFilterType(tab.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              filterType === tab.id
                ? "bg-[var(--accent-btn)] text-[var(--accent-btn-text)]"
                : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-soft-border)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Timeline Grid */}
      <div className="space-y-5">
        {filtered.map((item) => (
          <article key={item.id} className="bezel-outer">
            <div className="bezel-inner grid grid-cols-12 gap-6 p-6">
              <div className={item.evidenceImage ? "col-span-8 space-y-3" : "col-span-12 space-y-3"}>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[var(--accent-soft-border)] bg-[var(--accent-soft-bg)] px-3 py-0.5 font-mono text-[11px] font-semibold uppercase text-[var(--accent-secondary)]">
                    {item.type}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {item.period} · {item.location}
                  </span>
                  {item.highlight && (
                    <span className="rounded-full border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-3 py-0.5 font-mono text-[11px] font-semibold text-[var(--status-live-text)]">
                      {item.highlight}
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h2>
                  <p className="text-sm font-medium text-[var(--accent-primary)]">
                    {item.organization}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {s}
                    </span>
                  ))}
                  {item.sdgs.map((sdg) => (
                    <span
                      key={sdg}
                      className="rounded-md border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--status-live-text)]"
                    >
                      UN {sdg}
                    </span>
                  ))}
                </div>
              </div>

              {item.evidenceImage && (
                <div className="col-span-4 flex items-center">
                  <button
                    type="button"
                    onClick={() => setLightbox(item.evidenceImage ?? null)}
                    aria-label={`View verification photo for ${item.title}`}
                    className="w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)]"
                  >
                    <img
                      src={item.evidenceImage}
                      alt={`${item.title} evidence photo`}
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </button>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Evidence image preview"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close evidence photo"
              className="absolute -top-4 -right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
            >
              <Icons.X size={16} />
            </button>
            <img
              src={lightbox}
              alt="Enlarged verification evidence"
              className="max-h-[82vh] w-auto rounded-2xl border border-[var(--border-strong)]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
