"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import { getProjectHref } from "@/lib/portfolio-curation";
import { Icons } from "@/components/shared/BrandIcons";
import type { ProjectTrack } from "@/types/portfolio";

const TRACKS: Array<{ id: "all" | ProjectTrack; label: string }> = [
  { id: "all", label: "All" },
  { id: "industry", label: "Industry" },
  { id: "major-hackathon", label: "Flagship & AI" },
  { id: "academic-foundation", label: "Academic" },
];

export function ProjectsMobile() {
  const { bundle } = useAppRuntime();
  const [track, setTrack] = useState<"all" | ProjectTrack>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bundle.projects.filter((p) => {
      if (track !== "all" && p.track !== track) return false;
      if (!q) return true;
      return `${p.title} ${p.subtitle} ${p.organization} ${p.techStack.join(" ")}`
        .toLowerCase()
        .includes(q);
    });
  }, [bundle.projects, query, track]);

  return (
    <div className="mobile-container arch-enter space-y-5 pt-5">
      <header className="space-y-2 border-b border-[var(--border-hairline)] pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-link)]">
          Project Archive · {bundle.projects.length} Builds
        </p>
        <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
          Engineering Projects
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          Client production builds, internship deliverables, and AI/systems experiments.
        </p>
      </header>

      <div className="space-y-3">
        <div className="relative">
          <Icons.MagnifyingGlass
            size={16}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or technologies..."
            aria-label="Search projects"
            className="mobile-touch-target w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] pr-3 pl-9 text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>

        <div className="mobile-scroll-strip">
          {TRACKS.map((t) => {
            const active = track === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTrack(t.id)}
                className={`mobile-scroll-card inline-flex min-h-[40px] items-center rounded-lg border px-3.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--accent-primary)] bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((proj) => (
          <article key={proj.id} className="atelier-panel flex flex-col justify-between p-3.5">
            <div className="space-y-3">
              <div className="atelier-frame">
                <Link href={getProjectHref(proj.id)} className="atelier-frame-inner block">
                  <img
                    src={proj.previewImage}
                    alt={`${proj.title} preview`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[10px] tabular-nums text-[var(--text-muted)]">
                  {proj.period}
                </span>
                <span className="atelier-tag">{proj.category}</span>
                {proj.badge && <span className="atelier-award-badge">{proj.badge}</span>}
              </div>

              <div className="space-y-1">
                <h2 className="font-display text-base font-medium text-[var(--text-primary)]">
                  <Link href={getProjectHref(proj.id)}>{proj.title}</Link>
                </h2>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {proj.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-1">
                {proj.techStack.slice(0, 4).map((tech) => (
                  <span key={tech} className="atelier-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5 text-xs">
              <Link
                href={getProjectHref(proj.id)}
                className="inline-flex min-h-[44px] items-center gap-1 font-medium text-[var(--text-primary)]"
              >
                <span>Case study</span>
                <Icons.ArrowRight size={13} />
              </Link>
              {proj.liveUrl && (
                <a
                  href={proj.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 font-mono text-[var(--accent-link)]"
                >
                  <span>Live</span>
                  <Icons.ArrowUpRight size={12} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
