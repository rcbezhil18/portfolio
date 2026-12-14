"use client";

import React, { useMemo, useState } from "react";
import { useAppRuntime } from "@/lib/viewport";
import type { ExperienceType } from "@/types/portfolio";
import { Icons } from "@/components/shared/BrandIcons";

const EXP_FILTERS: Array<{ id: "all" | ExperienceType; label: string }> = [
  { id: "all", label: "All milestones" },
  { id: "internship", label: "Internships" },
  { id: "education", label: "Education" },
  { id: "hackathon", label: "Hackathons & CTF" },
  { id: "competition", label: "Tech expos" },
  { id: "paper", label: "IEEE research" },
  { id: "leadership", label: "Leadership & teaching" },
];

const EXP_TYPE_LABEL: Record<ExperienceType, string> = {
  internship: "Internship",
  education: "Education",
  hackathon: "Hackathon",
  competition: "Competition",
  leadership: "Leadership",
  "peer-teaching": "Peer teaching",
  paper: "IEEE research",
};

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
    <div className="desktop-container arch-enter py-12 space-y-10">
      {/* Identity & Bio Header */}
      <section className="grid grid-cols-12 gap-8 border-b border-[var(--border-hairline)] pb-10">
        <div className="col-span-8 space-y-4">
          <p className="font-mono text-xs font-medium text-[var(--text-muted)]">
            Journey, awards &amp; academic track record
          </p>
          <h1 className="font-display text-4xl font-medium text-[var(--text-primary)]">
            Experience, leadership &amp; verified evidence
          </h1>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {bundle.profile.bio}
          </p>
          <div className="arch-subtle p-4">
            <p className="font-mono text-xs font-medium text-[var(--accent-link)]">
              Career objective
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
              {bundle.profile.careerObjective}
            </p>
          </div>
        </div>

        <div className="col-span-4">
          <div className="arch-card flex h-full flex-col justify-between p-5">
            <div className="space-y-2.5">
              <p className="font-mono text-xs font-medium text-[var(--accent-link)]">
                Academic profile
              </p>
              <p className="font-display text-lg font-medium text-[var(--text-primary)]">
                {bundle.profile.institution}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                {bundle.profile.programme} · {bundle.profile.studyPeriod}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--border-hairline)] pt-4">
              <div className="arch-subtle p-3">
                <p className="text-[11px] text-[var(--text-muted)]">CGPA</p>
                <p className="font-display text-2xl font-medium tabular-nums text-[var(--text-primary)]">
                  {bundle.profile.cgpa}
                </p>
              </div>
              <div className="arch-subtle p-3">
                <p className="text-[11px] text-[var(--text-muted)]">IEEE Member</p>
                <p className="mt-1 font-mono text-xs font-medium tabular-nums text-[var(--accent-link)]">
                  #{bundle.profile.ieeeMemberId.replace(/^#/, "")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sharp Segmented Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1"
          role="tablist"
          aria-label="Experience type filter"
        >
          {EXP_FILTERS.map((tab) => {
            const selected = filterType === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilterType(tab.id)}
                className={`rounded-[6px] px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  selected
                    ? "bg-[var(--accent-btn)] text-[var(--accent-btn-text)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
          Showing {filtered.length} milestones
        </p>
      </div>

      {/* Timeline Grid */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="arch-card p-10 text-center space-y-3">
            <p className="font-display text-base font-medium text-[var(--text-primary)]">
              No milestones found for this track
            </p>
            <button
              type="button"
              onClick={() => setFilterType("all")}
              className="rounded-lg bg-[var(--accent-btn)] px-4 py-2 text-xs font-medium text-[var(--accent-btn-text)]"
            >
              Show all milestones
            </button>
          </div>
        ) : (
          filtered.map((item) => (
            <article
              key={item.id}
              className="arch-card grid grid-cols-12 gap-6 p-6 hover:border-[var(--border-strong)]"
            >
              <div className={item.evidenceImage ? "col-span-8 space-y-3" : "col-span-12 space-y-3"}>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="arch-tag font-medium text-[var(--accent-link)]">
                    {EXP_TYPE_LABEL[item.type] ?? item.type}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {item.period} · {item.location}
                  </span>
                  {item.highlight && (
                    <span className="rounded-[4px] border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--status-live-text)]">
                      {item.highlight}
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="font-display text-xl font-medium text-[var(--text-primary)]">
                    {item.title}
                  </h2>
                  <p className="text-sm font-medium text-[var(--accent-link)]">
                    {item.organization}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.skills.map((s) => (
                    <span key={s} className="arch-tag">
                      {s}
                    </span>
                  ))}
                  {item.sdgs.map((sdg) => (
                    <span
                      key={sdg}
                      className="rounded-[4px] border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--status-live-text)]"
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
                    className="w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
                  >
                    <img
                      src={item.evidenceImage}
                      alt={`${item.title} evidence photo`}
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </button>
                </div>
              )}
            </article>
          ))
        )}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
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
              className="absolute -top-3 -right-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-float)]"
            >
              <Icons.X size={16} />
            </button>
            <img
              src={lightbox}
              alt="Enlarged verification evidence"
              className="max-h-[82vh] w-auto rounded-[12px] border border-[var(--border-strong)]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
