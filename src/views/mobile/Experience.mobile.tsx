"use client";

import React, { useMemo, useState } from "react";
import { useAppRuntime } from "@/lib/viewport";
import type { ExperienceType } from "@/types/portfolio";
import { Icons } from "@/components/shared/BrandIcons";

const EXP_FILTERS: Array<{ id: "all" | ExperienceType; label: string }> = [
  { id: "all", label: "All" },
  { id: "internship", label: "Internship" },
  { id: "education", label: "Education" },
  { id: "hackathon", label: "CTF & hack" },
  { id: "competition", label: "Tech expo" },
  { id: "paper", label: "IEEE" },
  { id: "leadership", label: "Leadership" },
];

const EXP_TYPE_LABEL: Record<ExperienceType, string> = {
  internship: "Internship",
  education: "Education",
  hackathon: "Hackathon & CTF",
  competition: "Tech expo",
  leadership: "Leadership",
  "peer-teaching": "Peer teaching",
  paper: "IEEE research",
};

export function ExperienceMobile() {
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
    <div className="mobile-container arch-enter space-y-5 pt-5">
      <header className="space-y-2 border-b border-[var(--border-hairline)] pb-4">
        <p className="font-mono text-xs text-[var(--accent-link)]">
          Journey and recognition
        </p>
        <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
          Experience and milestones
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          {bundle.profile.bio}
        </p>
      </header>

      <div
        className="mobile-scroll-strip pb-1"
        role="tablist"
        aria-label="Experience type filter"
      >
        {EXP_FILTERS.map((tab) => {
          const active = filterType === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilterType(tab.id)}
              className={`mobile-scroll-card inline-flex min-h-[40px] items-center rounded-lg px-3.5 text-xs font-medium transition-colors duration-150 ${
                active
                  ? "bg-[var(--accent-btn)] text-[var(--accent-btn-text)]"
                  : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {filtered.map((item) => (
          <article key={item.id} className="arch-card flex flex-col justify-between space-y-3 p-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="arch-tag">{EXP_TYPE_LABEL[item.type]}</span>
                <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  {item.period}
                </span>
              </div>

              <div className="space-y-0.5">
                <h2 className="font-display text-base font-medium leading-snug text-[var(--text-primary)]">
                  {item.title}
                </h2>
                <p className="text-xs font-medium text-[var(--accent-link)]">
                  {item.organization}
                </p>
                <p className="text-xs text-[var(--text-muted)]">{item.location}</p>
              </div>

              {item.highlight && (
                <span className="inline-block rounded-[4px] border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--status-live-text)]">
                  {item.highlight}
                </span>
              )}

              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {item.skills.slice(0, 4).map((skill) => (
                  <span key={skill} className="arch-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {(item.evidenceImage || item.liveUrl) && (
              <div className="space-y-2.5 pt-1">
                {item.evidenceImage && (
                  <button
                    type="button"
                    onClick={() => setLightbox(item.evidenceImage ?? null)}
                    aria-label={`View verification photo for ${item.title}`}
                    className="block w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
                  >
                    <img
                      src={item.evidenceImage}
                      alt={`${item.title} verification evidence`}
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </button>
                )}

                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-touch-target inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--text-muted)]"
                  >
                    <span>Open live system</span>
                    <Icons.ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>

      {lightbox && (
        <div
          className="no-print fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Evidence photo preview"
          onClick={() => setLightbox(null)}
        >
          <div className="relative w-full max-w-2xl space-y-2.5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close evidence photo"
                className="mobile-touch-target inline-flex items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
              >
                <Icons.X size={18} />
              </button>
            </div>
            <img
              src={lightbox}
              alt="Enlarged verification evidence"
              className="max-h-[78vh] w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-surface)] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
