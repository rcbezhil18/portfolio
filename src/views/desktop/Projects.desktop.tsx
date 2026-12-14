"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import { PROJECTS_SEED } from "@/data/portfolio-seed";
import type { ProjectTrack } from "@/types/portfolio";
import { Icons } from "@/components/shared/BrandIcons";

const SEEDED_IDS = new Set(PROJECTS_SEED.map((p) => p.id));

export function getProjectRoute(id: string): string {
  return SEEDED_IDS.has(id) ? `/projects/${id}` : `/projects/view?id=${encodeURIComponent(id)}`;
}

const TRACK_TABS: Array<{ id: "all" | ProjectTrack; label: string }> = [
  { id: "all", label: "All builds" },
  { id: "industry", label: "Industry & freelance" },
  { id: "major-hackathon", label: "Major & hackathons" },
  { id: "academic-foundation", label: "Academic & core" },
];

export function ProjectsDesktop() {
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
        project.techStack.some((t) => t.toLowerCase().includes(q)) ||
        project.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [bundle.projects, activeTrack, search]);

  return (
    <div className="desktop-container arch-enter py-12 space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--border-hairline)] pb-8">
        <div className="max-w-2xl space-y-2.5">
          <p className="font-mono text-xs font-medium text-[var(--text-muted)]">
            Engineering repository · <span className="tabular-nums">{bundle.projects.length}</span> builds
          </p>
          <h1 className="font-display text-4xl font-medium text-[var(--text-primary)]">
            Production systems, research &amp; core software
          </h1>
          <p className="text-base text-[var(--text-secondary)]">
            Live client deployments, full-stack applications, ML diagnostic systems, and algorithmic foundations built end to end.
          </p>
        </div>

        <div className="relative w-80">
          <Icons.MagnifyingGlass
            size={16}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by stack, client, or keyword"
            aria-label="Filter projects"
            className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>
      </header>

      {/* Sharp Segmented Track Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1"
          role="tablist"
          aria-label="Project track filter"
        >
          {TRACK_TABS.map((tab) => {
            const count =
              tab.id === "all"
                ? bundle.projects.length
                : bundle.projects.filter((p) => p.track === tab.id).length;
            const selected = activeTrack === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTrack(tab.id)}
                className={`inline-flex items-center gap-2 rounded-[6px] px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  selected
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

        <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
          Showing {filtered.length} of {bundle.projects.length} builds
        </p>
      </div>

      {/* Desktop Projects Grid */}
      {filtered.length === 0 ? (
        <div className="arch-card p-12 text-center space-y-4">
          <p className="font-display text-lg font-medium text-[var(--text-primary)]">
            No projects match &ldquo;{search}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveTrack("all");
            }}
            className="rounded-lg bg-[var(--accent-btn)] px-5 py-2 text-xs font-medium text-[var(--accent-btn-text)] transition-colors duration-150 hover:bg-[var(--accent-btn-hover)]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-5">
          {filtered.map((project, idx) => (
            <article
              key={project.id}
              className="arch-card flex flex-col justify-between overflow-hidden p-5 hover:border-[var(--border-strong)]"
            >
              <div>
                <Link
                  href={getProjectRoute(project.id)}
                  className="mb-4 block overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
                >
                  <img
                    src={project.previewImage}
                    alt={`${project.title} preview`}
                    decoding="async"
                    className="aspect-[16/9] w-full object-cover object-top"
                  />
                </Link>

                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs tabular-nums text-[var(--accent-link)]">
                    {String(idx + 1).padStart(2, "0")} · {project.category}
                  </span>
                  <div className="flex items-center gap-2">
                    {project.liveUrl && (
                      <span className="inline-flex items-center gap-1 rounded-[4px] border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[var(--status-live-text)]">
                        Live
                      </span>
                    )}
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {project.period}
                    </span>
                  </div>
                </div>

                <Link href={getProjectRoute(project.id)} className="mt-2 block">
                  <h2 className="font-display text-lg font-medium text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent-link)]">
                    {project.title}
                  </h2>
                </Link>

                <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                  {project.subtitle}
                </p>

                <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 space-y-3 border-t border-[var(--border-hairline)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span key={tech} className="arch-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
                      >
                        <span>Live</span>
                        <Icons.ArrowUpRight size={12} />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        <Icons.GithubLogo size={14} />
                      </a>
                    )}
                  </div>

                  <Link
                    href={getProjectRoute(project.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-link)] hover:underline"
                  >
                    <span>Case study</span>
                    <Icons.ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
