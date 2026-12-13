"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useProjectCaseStudy } from "@/lib/useProjectCaseStudy";
import { ActionPill, Icons } from "@/components/shared/BrandIcons";

export function ProjectDetailDesktop({ projectId }: { projectId: string }) {
  const { resolved, loading } = useProjectCaseStudy(projectId);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="desktop-container py-20">
        <div className="bezel-outer">
          <div className="bezel-inner h-96 animate-pulse p-8" />
        </div>
      </div>
    );
  }

  if (!resolved) {
    return (
      <div className="desktop-container py-24 text-center space-y-5">
        <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">
          Project Case Study Not Found
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          The requested build slug (&ldquo;{projectId || "unknown"}&rdquo;) could not be located.
        </p>
        <Link href="/projects" className="inline-block">
          <ActionPill>Return to All Projects</ActionPill>
        </Link>
      </div>
    );
  }

  return (
    <div className="desktop-container py-14 space-y-10">
      <div className="flex items-center justify-between">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
        >
          <Icons.CaretLeft size={16} />
          <span>Back to Projects</span>
        </Link>

        <span className="rounded-full border border-[var(--accent-soft-border)] bg-[var(--accent-soft-bg)] px-3 py-1 font-mono text-xs text-[var(--accent-secondary)]">
          {resolved.category} · {resolved.period}
        </span>
      </div>

      {/* Header + Action Panel */}
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-8 space-y-4">
          <h1 className="font-display text-4xl font-bold text-[var(--text-primary)]">
            {resolved.title}
          </h1>
          <p className="text-lg text-[var(--text-secondary)]">{resolved.subtitle}</p>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {resolved.description}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {resolved.sdgs.map((sdg) => (
              <span
                key={sdg}
                className="rounded-full border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-3 py-1 font-mono text-xs text-[var(--status-live-text)]"
              >
                UN {sdg}
              </span>
            ))}
          </div>
        </div>

        <div className="col-span-4">
          <div className="bezel-outer">
            <div className="bezel-inner space-y-4 p-5">
              <div>
                <p className="font-mono text-xs text-[var(--text-muted)]">Organization</p>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {resolved.organization}
                </p>
              </div>
              {resolved.badge && (
                <div>
                  <p className="font-mono text-xs text-[var(--text-muted)]">Recognition / Role</p>
                  <p className="text-sm font-semibold text-[var(--accent-secondary)]">
                    {resolved.badge}
                  </p>
                </div>
              )}

              <div className="space-y-2.5 pt-2">
                {resolved.liveUrl && (
                  <a
                    href={resolved.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-between rounded-full bg-[var(--accent-btn)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-btn-text)] hover:bg-[var(--accent-btn-hover)]"
                  >
                    <span>Open Live Production</span>
                    <Icons.ArrowUpRight size={15} />
                  </a>
                )}
                {resolved.githubUrl && (
                  <a
                    href={resolved.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-between rounded-full border border-[var(--border-strong)] bg-[var(--bg-recessed)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                  >
                    <span>Inspect Repository</span>
                    <Icons.GithubLogo size={15} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Preview Screenshot */}
      <div className="bezel-outer">
        <div className="bezel-inner overflow-hidden p-3">
          <button
            type="button"
            onClick={() => setLightboxImage(resolved.previewImage)}
            aria-label="Zoom preview image"
            className="block w-full overflow-hidden rounded-xl border border-[var(--border-hairline)]"
          >
            <img
              src={resolved.previewImage}
              alt={`${resolved.title} architecture screenshot`}
              className="aspect-[16/8.5] w-full object-cover object-top"
            />
          </button>
        </div>
      </div>

      {/* Problem, Solution, Architecture */}
      <div className="grid grid-cols-3 gap-5">
        <div className="bezel-outer">
          <div className="bezel-inner space-y-2 p-6">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Problem Statement
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {resolved.problem}
            </p>
          </div>
        </div>

        <div className="bezel-outer">
          <div className="bezel-inner space-y-2 p-6">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Engineered Solution
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {resolved.solution}
            </p>
          </div>
        </div>

        <div className="bezel-outer">
          <div className="bezel-inner space-y-2 p-6">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              System Architecture
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {resolved.architecture}
            </p>
          </div>
        </div>
      </div>

      {/* Features & Outcomes */}
      <div className="grid grid-cols-2 gap-5">
        <div className="bezel-outer">
          <div className="bezel-inner space-y-4 p-6">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Key Technical Capabilities
            </h2>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {resolved.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Icons.Check size={16} className="mt-0.5 shrink-0 text-[var(--accent-primary)]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bezel-outer">
          <div className="bezel-inner space-y-4 p-6">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Verified Outcomes
            </h2>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {resolved.outcomes.map((out) => (
                <li key={out} className="flex items-start gap-2.5">
                  <Icons.Sparkle size={16} className="mt-0.5 shrink-0 text-[var(--accent-secondary)]" />
                  <span>{out}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Stack + Schema / Flow + Evidence */}
      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-6 bezel-outer">
          <div className="bezel-inner space-y-4 p-6">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {resolved.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
            {resolved.flowDiagram && (
              <div className="surface-recessed rounded-xl p-4">
                <p className="mb-1.5 font-mono text-[11px] uppercase text-[var(--text-muted)]">
                  Execution Pipeline
                </p>
                <p className="font-mono text-xs leading-relaxed text-[var(--accent-secondary)]">
                  {resolved.flowDiagram}
                </p>
              </div>
            )}
            {resolved.databaseSchema && (
              <div className="surface-recessed rounded-xl p-4">
                <p className="mb-1.5 font-mono text-[11px] uppercase text-[var(--text-muted)]">
                  Data Schema / Entities
                </p>
                <p className="font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                  {resolved.databaseSchema}
                </p>
              </div>
            )}
          </div>
        </div>

        {resolved.evidenceImage && (
          <div className="col-span-6 bezel-outer">
            <div className="bezel-inner space-y-3 p-6">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Verification Evidence
              </h2>
              <button
                type="button"
                onClick={() => setLightboxImage(resolved.evidenceImage ?? null)}
                aria-label="Enlarge project evidence photo"
                className="block w-full overflow-hidden rounded-xl border border-[var(--border-hairline)]"
              >
                <img
                  src={resolved.evidenceImage}
                  alt={`${resolved.title} recognition evidence`}
                  className="aspect-[16/9] w-full object-cover"
                />
              </button>
            </div>
          </div>
        )}
      </div>

      {lightboxImage && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox preview"
          onClick={() => setLightboxImage(null)}
        >
          <div className="relative max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close image preview"
              className="absolute -top-4 -right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] shadow-xl"
            >
              <Icons.X size={16} />
            </button>
            <img
              src={lightboxImage}
              alt={`${resolved.title} enlarged`}
              className="max-h-[84vh] w-auto rounded-2xl border border-[var(--border-strong)]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
