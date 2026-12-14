"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import { useProjectCaseStudy } from "@/lib/useProjectCaseStudy";
import { getProjectHref } from "@/lib/portfolio-curation";
import { ActionButton, Icons } from "@/components/shared/BrandIcons";
import { LightboxModal, PageSettle } from "@/components/shared/MotionPrimitives";

export function ProjectDetailDesktop({ projectId }: { projectId: string }) {
  const { bundle } = useAppRuntime();
  const { resolved, loading } = useProjectCaseStudy(projectId);
  const [lightbox, setLightbox] = useState<{ url: string; title: string } | null>(null);

  if (loading) {
    return (
      <div className="desktop-container py-20">
        <div className="atelier-panel mx-auto max-w-3xl p-8 text-center text-sm text-[var(--text-muted)]">
          Loading engineering case study...
        </div>
      </div>
    );
  }

  if (!resolved) {
    return (
      <div className="desktop-container py-20">
        <div className="atelier-panel mx-auto max-w-xl space-y-5 p-10 text-center">
          <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            Project case study not found
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            This project slug is unavailable or may have been updated in CMS.
          </p>
          <Link href="/projects">
            <ActionButton variant="primary">Return to Projects</ActionButton>
          </Link>
        </div>
      </div>
    );
  }

  const currentIdx = bundle.projects.findIndex((p) => p.id === resolved.id);
  const prevProj = currentIdx > 0 ? bundle.projects[currentIdx - 1] : null;
  const nextProj =
    currentIdx >= 0 && currentIdx < bundle.projects.length - 1
      ? bundle.projects[currentIdx + 1]
      : null;

  return (
    <PageSettle className="desktop-container py-12 space-y-12">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <Icons.CaretLeft size={14} />
          <span>Back to projects archive</span>
        </Link>
        <span className="atelier-tag tabular-nums">{resolved.period}</span>
      </div>

      {/* Header Monograph */}
      <header className="grid grid-cols-12 items-start gap-10 border-b border-[var(--border-hairline)] pb-10">
        <div className="col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-[var(--accent-link)]">{resolved.category}</span>
            <span className="atelier-tag">{resolved.organization}</span>
            {resolved.badge && <span className="atelier-award-badge">{resolved.badge}</span>}
          </div>

          <h1 className="font-display text-4xl leading-tight font-medium tracking-tight text-[var(--text-primary)]">
            {resolved.title}
          </h1>
          <p className="text-lg leading-relaxed text-[var(--text-secondary)]">{resolved.subtitle}</p>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {resolved.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {resolved.liveUrl && (
              <a href={resolved.liveUrl} target="_blank" rel="noopener noreferrer">
                <ActionButton variant="primary" icon={<Icons.ArrowUpRight size={15} />}>
                  Open Live Site
                </ActionButton>
              </a>
            )}
            {resolved.githubUrl && (
              <a href={resolved.githubUrl} target="_blank" rel="noopener noreferrer">
                <ActionButton variant="secondary" icon={<Icons.GithubLogo size={16} />}>
                  Source Code
                </ActionButton>
              </a>
            )}
          </div>
        </div>

        <div className="col-span-5">
          <div className="atelier-frame group">
            <button
              type="button"
              onClick={() => setLightbox({ url: resolved.previewImage, title: resolved.title })}
              className="atelier-frame-inner relative block w-full"
              aria-label={`Inspect ${resolved.title} screenshot`}
            >
              <img
                src={resolved.previewImage}
                alt={`${resolved.title} primary screenshot`}
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded bg-black/75 px-2.5 py-1 font-mono text-[10px] text-white">
                <Icons.Eye size={12} />
                <span>Zoom</span>
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Body Grid: Left Sticky Specs / Right Deep Narrative */}
      <div className="grid grid-cols-12 items-start gap-12">
        <aside className="col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="atelier-panel space-y-4 p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              Technologies Used
            </p>
            <div className="flex flex-wrap gap-1.5">
              {resolved.techStack.map((tech) => (
                <span key={tech} className="atelier-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {resolved.sdgs.length > 0 && (
            <div className="atelier-panel space-y-3 p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                UN SDG Alignment
              </p>
              <div className="flex flex-wrap gap-1.5">
                {resolved.sdgs.map((sdg) => (
                  <span key={sdg} className="atelier-tag">
                    {sdg}
                  </span>
                ))}
              </div>
            </div>
          )}

          {resolved.evidenceImage && (
            <div className="atelier-panel space-y-3 p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Verification Evidence
              </p>
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    url: resolved.evidenceImage!,
                    title: `${resolved.title} verification evidence`,
                  })
                }
                className="block w-full overflow-hidden rounded-lg border border-[var(--border-hairline)]"
              >
                <img
                  src={resolved.evidenceImage}
                  alt={`${resolved.title} evidence photo`}
                  className="aspect-[16/10] w-full object-cover"
                />
              </button>
            </div>
          )}
        </aside>

        <div className="col-span-8 space-y-10">
          <section className="grid grid-cols-2 gap-8 border-b border-[var(--border-hairline)] pb-8">
            <div className="space-y-2">
              <p className="font-mono text-xs text-[var(--accent-link)]">01 / Problem Statement</p>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {resolved.problem}
              </p>
            </div>
            <div className="space-y-2">
              <p className="font-mono text-xs text-[var(--accent-link)]">02 / Engineering Solution</p>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {resolved.solution}
              </p>
            </div>
          </section>

          <section className="space-y-3 border-b border-[var(--border-hairline)] pb-8">
            <p className="font-mono text-xs text-[var(--accent-link)]">03 / Architecture Overview</p>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {resolved.architecture}
            </p>
          </section>

          {resolved.features.length > 0 && (
            <section className="space-y-3 border-b border-[var(--border-hairline)] pb-8">
              <p className="font-mono text-xs text-[var(--accent-link)]">04 / Core Capabilities</p>
              <ul className="grid grid-cols-2 gap-3 text-sm text-[var(--text-secondary)]">
                {resolved.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Icons.Check size={15} className="mt-1 shrink-0 text-[var(--status-live-text)]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {(resolved.flowDiagram || resolved.databaseSchema) && (
            <section className="space-y-4 border-b border-[var(--border-hairline)] pb-8">
              <p className="font-mono text-xs text-[var(--accent-link)]">
                05 / Data Flow &amp; Schema Notes
              </p>
              {resolved.flowDiagram && (
                <pre className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                  {resolved.flowDiagram}
                </pre>
              )}
              {resolved.databaseSchema && (
                <pre className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                  {resolved.databaseSchema}
                </pre>
              )}
            </section>
          )}

          {resolved.outcomes.length > 0 && (
            <section className="space-y-3">
              <p className="font-mono text-xs text-[var(--accent-link)]">06 / Measured Outcomes</p>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                {resolved.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-award)]" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      {/* Previous / Next Navigation */}
      <nav
        aria-label="Case study pagination"
        className="flex items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-8 text-xs"
      >
        <div>
          {prevProj && (
            <Link
              href={getProjectHref(prevProj.id)}
              className="inline-flex items-center gap-2 font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <Icons.CaretLeft size={14} />
              <span>Previous: {prevProj.title}</span>
            </Link>
          )}
        </div>
        <div>
          {nextProj && (
            <Link
              href={getProjectHref(nextProj.id)}
              className="inline-flex items-center gap-2 font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <span>Next: {nextProj.title}</span>
              <Icons.CaretRight size={14} />
            </Link>
          )}
        </div>
      </nav>

      <LightboxModal
        imageUrl={lightbox?.url ?? null}
        title={lightbox?.title}
        onClose={() => setLightbox(null)}
      />
    </PageSettle>
  );
}
