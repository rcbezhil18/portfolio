"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import { getProjectRoute } from "@/views/desktop/Projects.desktop";
import type { ProjectTrack } from "@/types/portfolio";
import { Icons } from "@/components/shared/BrandIcons";

const TRACK_TABS: Array<{ id: "all" | ProjectTrack; label: string }> = [
  { id: "all", label: "All" },
  { id: "industry", label: "Client & Live" },
  { id: "major-hackathon", label: "Hackathons" },
  { id: "academic-foundation", label: "Core CS" },
];

export function ProjectsMobile() {
  const { bundle } = useAppRuntime();
  const [activeTrack, setActiveTrack] = useState<"all" | ProjectTrack>("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bundle.projects.filter((project) => {
      const matchTrack = activeTrack === "all" || project.track === activeTrack;
      if (!matchTrack) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [bundle.projects, activeTrack, search]);

  return (
    <div className="mobile-container space-y-5 pt-5">
      <header className="space-y-2">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
          {bundle.projects.length} Shipped Builds
        </p>
        <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          Engineering Projects
        </h1>
      </header>

      <div className="relative">
        <Icons.MagnifyingGlass
          size={16}
          className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--text-muted)]"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects or tech..."
          aria-label="Filter projects"
          className="mobile-touch-target w-full rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
        />
      </div>

      {/* Horizontal Touch-Friendly Track Strip */}
      <div className="mobile-scroll-strip pb-1">
        {TRACK_TABS.map((tab) => {
          const selected = activeTrack === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTrack(tab.id)}
              className={`mobile-scroll-card mobile-touch-target inline-flex items-center rounded-full px-4 text-xs font-semibold ${
                selected
                  ? "bg-[var(--accent-btn)] text-[var(--accent-btn-text)]"
                  : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Single-Column Mobile Feed / 2-Col iPad Portrait */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {filtered.map((project) => (
          <article key={project.id} className="bezel-outer">
            <div className="bezel-inner space-y-3 p-4">
              <Link href={getProjectRoute(project.id)} className="block">
                <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)]">
                  <img
                    src={project.previewImage}
                    alt={`${project.title} preview`}
                    decoding="async"
                    className="aspect-[16/9] w-full object-cover object-top"
                  />
                  {project.liveUrl && (
                    <span className="absolute top-2 left-2 rounded-full bg-black/80 px-2 py-0.5 font-mono text-[10px] text-emerald-300 border border-emerald-500/40">
                      Live
                    </span>
                  )}
                </div>
              </Link>

              <div>
                <p className="font-mono text-[11px] text-[var(--accent-secondary)]">
                  {project.category} · {project.period}
                </p>
                <h2 className="mt-0.5 font-display text-lg font-bold text-[var(--text-primary)]">
                  {project.title}
                </h2>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {project.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
                <Link
                  href={getProjectRoute(project.id)}
                  className="mobile-touch-target inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--accent-soft-bg)] px-3 text-xs font-semibold text-[var(--accent-secondary)]"
                >
                  <span>Case Study</span>
                  <Icons.ArrowRight size={13} />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title}`}
                    className="mobile-touch-target inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] px-3.5 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    <Icons.ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
