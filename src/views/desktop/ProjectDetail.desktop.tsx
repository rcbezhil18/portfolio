"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useProjectCaseStudy } from "@/lib/useProjectCaseStudy";
import { ActionButton, Icons } from "@/components/shared/BrandIcons";

export function ProjectDetailDesktop({ projectId }: { projectId: string }) {
  const { resolved, loading } = useProjectCaseStudy(projectId);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="desktop-container py-16">
        <div className="arch-card flex h-80 items-center justify-center p-8 text-sm text-[var(--text-muted)]">
          Loading case study...
        </div>
      </div>
    );
  }

  if (!resolved) {
    return (
      <div className="desktop-container py-20">
        <div className="arch-card mx-auto max-w-xl p-10 text-center space-y-5">
          <h1 className="font-display text-3xl font-medium text-[var(--text-primary)]">
            Project case study not found
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            The requested build slug (&ldquo;{projectId || "unknown"}&rdquo;) could not be located.
          </p>
          <Link href="/projects" className="inline-block">
            <ActionButton variant="primary">Return to all projects</ActionButton>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="desktop-container arch-enter py-12 space-y-8">
      <div className="flex items-center justify-between">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-link)]"
        >
          <Icons.CaretLeft size={16} />
          <span>Back to projects</span>
        </Link>

        <span className="arch-tag">
          {resolved.category} · {resolved.period}
        </span>
      </div>

      {/* Header + Action Panel */}
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-8 space-y-4">
          <h1 className="font-display text-4xl font-medium text-[var(--text-primary)]">
            {resolved.title}
          </h1>
          <p className="text-lg text-[var(--text-secondary)]">{resolved.subtitle}</p>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {resolved.description}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {resolved.sdgs.map((sdg) => (
              <span
                key={sdg}
                className="rounded-[4px] border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--status-live-text)]"
              >
                UN {sdg}
              </span>
            ))}
          </div>
        </div>

        <div className="col-span-4">
          <div className="arch-card space-y-4 p-5">
            <div>
              <p className="font-mono text-xs text-[var(--text-muted)]">Organization</p>
              <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                {resolved.organization}
              </p>
            </div>
            {resolved.badge && (
              <div>
                <p className="font-mono text-xs text-[var(--text-muted)]">Recognition / scope</p>
                <p className="mt-0.5 text-sm font-medium text-[var(--accent-link)]">
                  {resolved.badge}
                </p>
              </div>
            )}

            <div className="space-y-2.5 pt-2 border-t border-[var(--border-hairline)]">
              {resolved.liveUrl && (
                <a
                  href={resolved.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[40px] w-full items-center justify-between rounded-lg bg-[var(--accent-btn)] px-4 py-2 text-xs font-medium text-[var(--accent-btn-text)] transition-colors duration-150 hover:bg-[var(--accent-btn-hover)]"
                >
                  <span>Open live production</span>
                  <Icons.ArrowUpRight size={15} />
                </a>
              )}
              {resolved.githubUrl && (
                <a
                  href={resolved.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[40px] w-full items-center justify-between rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
                >
                  <span>Inspect repository</span>
                  <Icons.GithubLogo size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Preview Screenshot */}
      <div className="arch-card overflow-hidden p-3">
        <button
          type="button"
          onClick={() => setLightboxImage(resolved.previewImage)}
          aria-label="Zoom preview image"
          className="block w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
        >
          <img
            src={resolved.previewImage}
            alt={`${resolved.title} architecture screenshot`}
            decoding="async"
            className="aspect-[16/8.5] w-full object-cover object-top"
          />
        </button>
      </div>

      {/* Problem, Solution, Architecture */}
      <div className="grid grid-cols-3 gap-5">
        <div className="arch-card space-y-2 p-6">
          <h2 className="font-display text-lg font-medium text-[var(--text-primary)]">
            Problem statement
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {resolved.problem}
          </p>
        </div>

        <div className="arch-card space-y-2 p-6">
          <h2 className="font-display text-lg font-medium text-[var(--text-primary)]">
            Engineered solution
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {resolved.solution}
          </p>
        </div>

        <div className="arch-card space-y-2 p-6">
          <h2 className="font-display text-lg font-medium text-[var(--text-primary)]">
            System architecture
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {resolved.architecture}
          </p>
        </div>
      </div>

      {/* Features & Outcomes */}
      <div className="grid grid-cols-2 gap-5">
        <div className="arch-card space-y-4 p-6">
          <h2 className="font-display text-lg font-medium text-[var(--text-primary)]">
            Key technical capabilities
          </h2>
          <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
            {resolved.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <Icons.Check size={16} className="mt-0.5 shrink-0 text-[var(--accent-link)]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="arch-card space-y-4 p-6">
          <h2 className="font-display text-lg font-medium text-[var(--text-primary)]">
            Verified outcomes
          </h2>
          <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
            {resolved.outcomes.map((out) => (
              <li key={out} className="flex items-start gap-2.5">
                <Icons.Trophy size={16} className="mt-0.5 shrink-0 text-[var(--status-live-text)]" />
                <span>{out}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Stack + Schema / Flow + Evidence */}
      <div className="grid grid-cols-12 gap-5">
        <div
          className={`arch-card space-y-4 p-6 ${
            resolved.evidenceImage ? "col-span-6" : "col-span-12"
          }`}
        >
          <h2 className="font-display text-lg font-medium text-[var(--text-primary)]">
            Technology stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {resolved.techStack.map((tech) => (
              <span key={tech} className="arch-tag">
                {tech}
              </span>
            ))}
          </div>
          {resolved.flowDiagram && (
            <div className="arch-subtle p-4">
              <p className="mb-1.5 font-mono text-xs text-[var(--text-muted)]">
                Execution pipeline
              </p>
              <p className="font-mono text-xs leading-relaxed text-[var(--accent-link)]">
                {resolved.flowDiagram}
              </p>
            </div>
          )}
          {resolved.databaseSchema && (
            <div className="arch-subtle p-4">
              <p className="mb-1.5 font-mono text-xs text-[var(--text-muted)]">
                Data schema / entities
              </p>
              <p className="font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                {resolved.databaseSchema}
              </p>
            </div>
          )}
        </div>

        {resolved.evidenceImage && (
          <div className="arch-card col-span-6 space-y-3 p-6">
            <h2 className="font-display text-lg font-medium text-[var(--text-primary)]">
              Verification evidence
            </h2>
            <button
              type="button"
              onClick={() => setLightboxImage(resolved.evidenceImage ?? null)}
              aria-label="Enlarge project evidence photo"
              className="block w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
            >
              <img
                src={resolved.evidenceImage}
                alt={`${resolved.title} recognition evidence`}
                decoding="async"
                className="aspect-[16/9] w-full object-cover"
              />
            </button>
          </div>
        )}
      </div>

      {lightboxImage && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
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
              className="absolute -top-3 -right-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-float)]"
            >
              <Icons.X size={16} />
            </button>
            <img
              src={lightboxImage}
              alt={`${resolved.title} enlarged`}
              className="max-h-[84vh] w-auto rounded-[12px] border border-[var(--border-strong)]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
