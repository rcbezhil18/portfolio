"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import { getProjectHref } from "@/lib/portfolio-curation";
import { Icons } from "@/components/shared/BrandIcons";
import { LightboxModal, PageSettle, Reveal } from "@/components/shared/MotionPrimitives";
import type { ProjectTrack } from "@/types/portfolio";

const TRACK_FILTERS: Array<{ id: "all" | ProjectTrack; label: string }> = [
  { id: "all", label: "All Builds" },
  { id: "industry", label: "Industry & Live Clients" },
  { id: "major-hackathon", label: "Major & Hackathons" },
  { id: "academic-foundation", label: "Academic & Core CS" },
];

export function ProjectsDesktop() {
  const { bundle } = useAppRuntime();
  const [track, setTrack] = useState<"all" | ProjectTrack>("all");
  const [query, setQuery] = useState("");
  const [layoutMode, setLayoutMode] = useState<"showcase" | "ledger">("showcase");
  const [lightbox, setLightbox] = useState<{
    url: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bundle.projects.filter((p) => {
      if (track !== "all" && p.track !== track) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.subtitle} ${p.description} ${p.organization} ${p.techStack.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [bundle.projects, query, track]);

  const counts = useMemo(
    () => ({
      all: bundle.projects.length,
      industry: bundle.projects.filter((p) => p.track === "industry").length,
      "major-hackathon": bundle.projects.filter((p) => p.track === "major-hackathon").length,
      "academic-foundation": bundle.projects.filter((p) => p.track === "academic-foundation").length,
    }),
    [bundle.projects]
  );

  return (
    <PageSettle className="desktop-container py-12 space-y-10">
      <header className="grid grid-cols-12 items-end gap-8 border-b border-[var(--border-hairline)] pb-8">
        <div className="col-span-8 space-y-2.5">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-link)]">
            Engineering Directory · {bundle.projects.length} Shipped Systems
          </p>
          <h1 className="font-display text-4xl font-medium tracking-tight text-[var(--text-primary)]">
            Complete Project Archive
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Full catalogue spanning commercial storefronts, internship deliverables, applied AI prototypes,
            and foundational systems engineering coursework.
          </p>
        </div>

        <div className="col-span-4 flex flex-col items-end gap-3">
          <div className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1 text-xs">
            <button
              type="button"
              onClick={() => setLayoutMode("showcase")}
              className={`rounded-md px-3 py-1.5 font-medium transition-colors ${
                layoutMode === "showcase"
                  ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              Showcase Grid
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode("ledger")}
              className={`rounded-md px-3 py-1.5 font-medium transition-colors ${
                layoutMode === "ledger"
                  ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              Index Ledger
            </button>
          </div>
        </div>
      </header>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {TRACK_FILTERS.map((f) => {
            const active = track === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setTrack(f.id)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--accent-primary)] bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span>{f.label}</span>
                <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                  {counts[f.id]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-72">
          <Icons.MagnifyingGlass
            size={15}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by title, stack, or org..."
            aria-label="Filter projects"
            className="h-10 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] pr-3 pl-9 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="atelier-panel py-16 text-center text-sm text-[var(--text-muted)]">
          No projects match the current filter criteria.
        </div>
      ) : layoutMode === "ledger" ? (
        <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
          <div className="grid grid-cols-12 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-5 py-3 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            <span className="col-span-2">Period</span>
            <span className="col-span-4">Project &amp; Organization</span>
            <span className="col-span-4">Primary Stack</span>
            <span className="col-span-2 text-right">Actions</span>
          </div>
          <div className="divide-y divide-[var(--border-hairline)]">
            {filtered.map((proj) => (
              <div
                key={proj.id}
                className="grid grid-cols-12 items-center gap-4 px-5 py-4 transition-colors hover:bg-[var(--bg-subtle)]/50"
              >
                <div className="col-span-2 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  {proj.period}
                </div>
                <div className="col-span-4 space-y-0.5 pr-3">
                  <Link
                    href={getProjectHref(proj.id)}
                    className="font-display text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-link)]"
                  >
                    {proj.title}
                  </Link>
                  <p className="truncate text-xs text-[var(--text-muted)]">{proj.organization}</p>
                </div>
                <div className="col-span-4 flex flex-wrap gap-1.5">
                  {proj.techStack.slice(0, 4).map((t) => (
                    <span key={t} className="atelier-tag">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="col-span-2 flex items-center justify-end gap-3 text-xs">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[var(--accent-link)] hover:underline"
                    >
                      Live
                    </a>
                  )}
                  <Link
                    href={getProjectHref(proj.id)}
                    className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] hover:text-[var(--accent-link)]"
                  >
                    <span>Inspect</span>
                    <Icons.ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-8">
          {filtered.map((proj, idx) => (
            <Reveal key={proj.id} delay={Math.min(idx * 0.03, 0.2)}>
              <article className="atelier-panel flex h-full flex-col justify-between p-5">
                <div className="space-y-4">
                  <div className="atelier-frame group">
                    <div className="atelier-frame-inner relative">
                      <Link href={getProjectHref(proj.id)} className="block">
                        <img
                          src={proj.previewImage}
                          alt={`${proj.title} preview`}
                          loading={idx < 4 ? "eager" : "lazy"}
                          decoding="async"
                          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            url: proj.previewImage,
                            title: proj.title,
                            subtitle: `${proj.organization} · ${proj.period}`,
                          })
                        }
                        aria-label={`Zoom ${proj.title} screenshot`}
                        className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/20 bg-black/65 text-white opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        <Icons.Eye size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                      {proj.period}
                    </span>
                    <span className="atelier-tag">{proj.category}</span>
                    {proj.badge && <span className="atelier-award-badge">{proj.badge}</span>}
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="font-display text-xl font-medium text-[var(--text-primary)]">
                      <Link href={getProjectHref(proj.id)} className="hover:text-[var(--accent-link)]">
                        {proj.title}
                      </Link>
                    </h2>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {proj.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-3 border-t border-[var(--border-hairline)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.techStack.slice(0, 6).map((tech) => (
                      <span key={tech} className="atelier-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <Link
                      href={getProjectHref(proj.id)}
                      className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)] hover:text-[var(--accent-link)]"
                    >
                      <span>Case study</span>
                      <Icons.ArrowRight size={13} />
                    </Link>
                    <div className="flex items-center gap-3 font-mono text-[var(--text-muted)]">
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                        >
                          <span>Live</span>
                          <Icons.ArrowUpRight size={12} />
                        </a>
                      )}
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                        >
                          <span>GitHub</span>
                          <Icons.ArrowUpRight size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}

      <LightboxModal
        imageUrl={lightbox?.url ?? null}
        title={lightbox?.title}
        subtitle={lightbox?.subtitle}
        onClose={() => setLightbox(null)}
      />
    </PageSettle>
  );
}
