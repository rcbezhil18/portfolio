"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import { useProjectCaseStudy } from "@/lib/useProjectCaseStudy";
import { getProjectHref } from "@/lib/portfolio-curation";
import { Icons } from "@/components/shared/BrandIcons";
import { LightboxModal } from "@/components/shared/MotionPrimitives";

export function ProjectDetailMobile({ projectId }: { projectId: string }) {
  const { bundle } = useAppRuntime();
  const { resolved, loading } = useProjectCaseStudy(projectId);
  const [lightbox, setLightbox] = useState<{ url: string; title: string } | null>(null);

  if (loading) {
    return (
      <div className="mobile-container arch-enter pt-6">
        <div className="atelier-panel p-6 text-sm text-[var(--text-muted)]">
          Loading case study...
        </div>
      </div>
    );
  }

  if (!resolved) {
    return (
      <div className="mobile-container arch-enter py-12">
        <div className="atelier-panel space-y-4 p-6 text-center">
          <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            Project not found
          </h1>
          <p className="text-xs text-[var(--text-secondary)]">
            The requested project slug could not be located.
          </p>
          <Link
            href="/projects"
            className="mobile-touch-target inline-flex items-center justify-center rounded-lg bg-[var(--accent-btn)] px-5 text-xs font-medium text-[var(--accent-btn-text)]"
          >
            Back to all projects
          </Link>
        </div>
      </div>
    );
  }

  const currentIdx = bundle.projects.findIndex((p) => p.id === resolved.id);
  const nextProj =
    currentIdx >= 0 && currentIdx < bundle.projects.length - 1
      ? bundle.projects[currentIdx + 1]
      : null;

  return (
    <div className="mobile-container arch-enter space-y-6 pt-5">
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/projects"
          className="mobile-touch-target inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]"
        >
          <Icons.CaretLeft size={15} />
          <span>Projects</span>
        </Link>
        <span className="atelier-tag tabular-nums">{resolved.period}</span>
      </div>

      <header className="space-y-2.5 border-b border-[var(--border-hairline)] pb-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[11px] text-[var(--accent-link)]">{resolved.category}</span>
          {resolved.badge && <span className="atelier-award-badge">{resolved.badge}</span>}
        </div>
        <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
          {resolved.title}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{resolved.subtitle}</p>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          {resolved.description}
        </p>
      </header>

      <div className="atelier-frame">
        <button
          type="button"
          onClick={() => setLightbox({ url: resolved.previewImage, title: resolved.title })}
          className="atelier-frame-inner relative block w-full"
          aria-label={`Inspect ${resolved.title} screenshot`}
        >
          <img
            src={resolved.previewImage}
            alt={`${resolved.title} preview`}
            className="aspect-[16/9] w-full object-cover object-top"
          />
          <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded bg-black/75 px-2 py-1 font-mono text-[10px] text-white">
            <Icons.Eye size={11} />
            <span>Zoom</span>
          </span>
        </button>
      </div>

      {(resolved.liveUrl || resolved.githubUrl) && (
        <div className="flex gap-2.5">
          {resolved.liveUrl && (
            <a
              href={resolved.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-touch-target flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-btn)] px-4 text-xs font-medium text-[var(--accent-btn-text)]"
            >
              <span>Live site</span>
              <Icons.ArrowUpRight size={14} />
            </a>
          )}
          {resolved.githubUrl && (
            <a
              href={resolved.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-touch-target flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 text-xs font-medium text-[var(--text-primary)]"
            >
              <Icons.GithubLogo size={15} />
              <span>Source</span>
            </a>
          )}
        </div>
      )}

      <div className="space-y-5">
        <section className="atelier-panel space-y-2 p-4">
          <h2 className="font-mono text-xs text-[var(--accent-link)]">Problem</h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{resolved.problem}</p>
        </section>

        <section className="atelier-panel space-y-2 p-4">
          <h2 className="font-mono text-xs text-[var(--accent-link)]">Solution</h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{resolved.solution}</p>
        </section>

        <section className="atelier-panel space-y-2 p-4">
          <h2 className="font-mono text-xs text-[var(--accent-link)]">Architecture</h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {resolved.architecture}
          </p>
        </section>

        <section className="atelier-panel space-y-2.5 p-4">
          <h2 className="font-mono text-xs text-[var(--accent-link)]">Tech Stack</h2>
          <div className="flex flex-wrap gap-1.5">
            {resolved.techStack.map((tech) => (
              <span key={tech} className="atelier-tag">
                {tech}
              </span>
            ))}
          </div>
        </section>

        {resolved.outcomes.length > 0 && (
          <section className="atelier-panel space-y-2 p-4">
            <h2 className="font-mono text-xs text-[var(--accent-link)]">Outcomes</h2>
            <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
              {resolved.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-award)]" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {resolved.evidenceImage && (
          <div className="atelier-frame">
            <button
              type="button"
              onClick={() =>
                setLightbox({
                  url: resolved.evidenceImage!,
                  title: `${resolved.title} evidence`,
                })
              }
              className="atelier-frame-inner block w-full"
            >
              <img
                src={resolved.evidenceImage}
                alt={`${resolved.title} verification evidence`}
                className="aspect-[16/10] w-full object-cover"
              />
            </button>
          </div>
        )}
      </div>

      {nextProj && (
        <div className="border-t border-[var(--border-hairline)] pt-4">
          <Link
            href={getProjectHref(nextProj.id)}
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[var(--accent-link)]"
          >
            <span>Next project: {nextProj.title}</span>
            <Icons.ArrowRight size={13} />
          </Link>
        </div>
      )}

      <LightboxModal
        imageUrl={lightbox?.url ?? null}
        title={lightbox?.title}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}
