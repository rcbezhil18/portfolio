"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useProjectCaseStudy } from "@/lib/useProjectCaseStudy";
import { Icons } from "@/components/shared/BrandIcons";

export function ProjectDetailMobile({ projectId }: { projectId: string }) {
  const { resolved, loading } = useProjectCaseStudy(projectId);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="mobile-container arch-enter pt-6">
        <div className="arch-card p-6 text-sm text-[var(--text-muted)]">
          Loading case study...
        </div>
      </div>
    );
  }

  if (!resolved) {
    return (
      <div className="mobile-container arch-enter py-12">
        <div className="arch-card space-y-4 p-6 text-center">
          <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            Project not found
          </h1>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            The requested project slug could not be located.
          </p>
          <Link
            href="/projects"
            className="mobile-touch-target inline-flex items-center justify-center rounded-lg bg-[var(--accent-btn)] px-5 text-xs font-medium text-[var(--accent-btn-text)] transition-colors duration-150 hover:bg-[var(--accent-btn-hover)]"
          >
            Back to all projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mobile-container arch-enter space-y-6 pt-5">
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/projects"
          className="mobile-touch-target inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
        >
          <Icons.CaretLeft size={15} />
          <span>Projects</span>
        </Link>
        <span className="arch-tag tabular-nums">{resolved.period}</span>
      </div>

      <header className="space-y-2.5 border-b border-[var(--border-hairline)] pb-4">
        <p className="font-mono text-xs text-[var(--accent-link)]">{resolved.category}</p>
        <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
          {resolved.title}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{resolved.subtitle}</p>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          {resolved.description}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          <span className="arch-tag">{resolved.organization}</span>
          {resolved.badge && <span className="arch-tag">{resolved.badge}</span>}
          {resolved.sdgs.map((sdg) => (
            <span key={sdg} className="arch-tag">
              UN {sdg}
            </span>
          ))}
        </div>
      </header>

      <div className="arch-card overflow-hidden p-2">
        <button
          type="button"
          onClick={() => setLightboxImage(resolved.previewImage)}
          aria-label={`Inspect ${resolved.title} preview screenshot`}
          className="block w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
        >
          <img
            src={resolved.previewImage}
            alt={`${resolved.title} preview`}
            decoding="async"
            className="aspect-[16/9] w-full object-cover object-top"
          />
        </button>
      </div>

      {(resolved.liveUrl || resolved.githubUrl) && (
        <div className="flex gap-2.5">
          {resolved.liveUrl && (
            <a
              href={resolved.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-touch-target flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-btn)] px-4 text-xs font-medium text-[var(--accent-btn-text)] transition-colors duration-150 hover:bg-[var(--accent-btn-hover)]"
            >
              <span>Live demo</span>
              <Icons.ArrowUpRight size={15} />
            </a>
          )}
          {resolved.githubUrl && (
            <a
              href={resolved.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-touch-target flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
            >
              <Icons.GithubLogo size={15} />
              <span>GitHub</span>
            </a>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <section className="arch-subtle space-y-1.5 p-4">
          <h2 className="font-display text-sm font-medium text-[var(--text-primary)]">Problem</h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{resolved.problem}</p>
        </section>
        <section className="arch-subtle space-y-1.5 p-4">
          <h2 className="font-display text-sm font-medium text-[var(--text-primary)]">Solution</h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{resolved.solution}</p>
        </section>
        <section className="arch-subtle space-y-1.5 p-4 sm:col-span-2">
          <h2 className="font-display text-sm font-medium text-[var(--text-primary)]">
            Architecture
          </h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {resolved.architecture}
          </p>
        </section>
      </div>

      <section className="arch-card space-y-4 p-4">
        <h2 className="font-display text-base font-medium text-[var(--text-primary)]">
          Capabilities and outcomes
        </h2>

        <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
          {resolved.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <Icons.Check size={14} className="mt-0.5 shrink-0 text-[var(--accent-link)]" />
              <span className="min-w-0 break-words">{f}</span>
            </li>
          ))}
          {resolved.outcomes.map((o) => (
            <li key={o} className="flex items-start gap-2">
              <Icons.ArrowUpRight
                size={14}
                className="mt-0.5 shrink-0 text-[var(--status-live-text)]"
              />
              <span className="min-w-0 break-words">{o}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-3">
          {resolved.techStack.map((tech) => (
            <span key={tech} className="arch-tag">
              {tech}
            </span>
          ))}
        </div>
      </section>

      {(resolved.flowDiagram || resolved.databaseSchema) && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {resolved.flowDiagram && (
            <section className="arch-subtle space-y-1.5 p-4">
              <h2 className="font-display text-sm font-medium text-[var(--text-primary)]">
                System flow
              </h2>
              <p className="break-words font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                {resolved.flowDiagram}
              </p>
            </section>
          )}
          {resolved.databaseSchema && (
            <section className="arch-subtle space-y-1.5 p-4">
              <h2 className="font-display text-sm font-medium text-[var(--text-primary)]">
                Data schema
              </h2>
              <p className="break-words font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                {resolved.databaseSchema}
              </p>
            </section>
          )}
        </div>
      )}

      {resolved.evidenceImage && (
        <section className="arch-card space-y-3 p-4">
          <h2 className="font-display text-sm font-medium text-[var(--text-primary)]">
            Verification evidence
          </h2>
          <button
            type="button"
            onClick={() => setLightboxImage(resolved.evidenceImage ?? null)}
            aria-label={`Inspect ${resolved.title} verification evidence`}
            className="block w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
          >
            <img
              src={resolved.evidenceImage}
              alt={`${resolved.title} verification evidence`}
              decoding="async"
              className="aspect-[16/9] w-full object-cover"
            />
          </button>
        </section>
      )}

      {lightboxImage && (
        <div
          className="no-print fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged project image"
          onClick={() => setLightboxImage(null)}
        >
          <div className="relative w-full max-w-2xl space-y-2.5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close image preview"
                className="mobile-touch-target inline-flex items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
              >
                <Icons.X size={18} />
              </button>
            </div>
            <img
              src={lightboxImage}
              alt={`${resolved.title} enlarged view`}
              className="max-h-[78vh] w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-surface)] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
