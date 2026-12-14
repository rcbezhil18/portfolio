"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import { getProjectRoute } from "@/views/desktop/Projects.desktop";
import type { ProjectTrack } from "@/types/portfolio";
import { Icons } from "@/components/shared/BrandIcons";

const TRACK_TABS: Array<{ id: "all" | ProjectTrack; label: string }> = [
  { id: "all", label: "All" },
  { id: "industry", label: "Client & live" },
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
        project.subtitle.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [bundle.projects, activeTrack, search]);

  return (
    <div className="mobile-container arch-enter space-y-5 pt-5">
      <header className="space-y-1.5 border-b border-[var(--border-hairline)] pb-4">
        <p className="font-mono text-xs tabular-nums text-[var(--accent-link)]">
          {bundle.projects.length} shipped builds
        </p>
        <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
          Engineering projects
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          Live client sites, hackathon winners, and core CS systems.
        </p>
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
          placeholder="Search projects or tech"
          aria-label="Filter projects"
          className="mobile-touch-target w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] pr-10 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            aria-label="Clear search"
            className="mobile-touch-target absolute top-0 right-0 inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <Icons.X size={16} />
          </button>
        )}
      </div>

      {/* Horizontal Touch-Friendly Architectural Tabs */}
      <div
        className="mobile-scroll-strip pb-1"
        role="tablist"
        aria-label="Project track filter"
      >
        {TRACK_TABS.map((tab) => {
          const selected = activeTrack === tab.id;
          const count =
            tab.id === "all"
              ? bundle.projects.length
              : bundle.projects.filter((p) => p.track === tab.id).length;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTrack(tab.id)}
              className={`mobile-scroll-card inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-medium transition-colors duration-150 ${
                selected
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

      {filtered.length === 0 ? (
        <div className="arch-card space-y-3 p-6 text-center">
          <p className="font-display text-base font-medium text-[var(--text-primary)]">
            No matching builds found
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            Try clearing the search query or switching tracks.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveTrack("all");
            }}
            className="mobile-touch-target inline-flex items-center justify-center rounded-lg bg-[var(--accent-btn)] px-4 text-xs font-medium text-[var(--accent-btn-text)]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {filtered.map((project) => (
            <article key={project.id} className="arch-card flex flex-col justify-between p-4">
              <div>
                <Link href={getProjectRoute(project.id)} className="block">
                  <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                    <img
                      src={project.previewImage}
                      alt={`${project.title} preview`}
                      decoding="async"
                      className="aspect-[16/9] w-full object-cover object-top"
                    />
                  </div>
                </Link>

                <div className="mt-3 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      {project.category} · {project.period}
                    </p>
                    {project.liveUrl && (
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--status-live-text)]">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--status-live-text)]"
                        />
                        Live
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-base font-medium text-[var(--text-primary)]">
                    <Link
                      href={getProjectRoute(project.id)}
                      className="transition-colors duration-150 hover:text-[var(--accent-link)]"
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span key={tech} className="arch-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
                <Link
                  href={getProjectRoute(project.id)}
                  className="mobile-touch-target inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--text-muted)]"
                >
                  <span>Case study</span>
                  <Icons.ArrowRight size={14} />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title}`}
                    className="mobile-touch-target inline-flex items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
                  >
                    <Icons.ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
