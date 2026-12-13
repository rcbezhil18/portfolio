"use client";

import React from "react";
import Link from "next/link";
import { useProjectCaseStudy } from "@/lib/useProjectCaseStudy";
import { Icons } from "@/components/shared/BrandIcons";

export function ProjectDetailMobile({ projectId }: { projectId: string }) {
  const { resolved, loading } = useProjectCaseStudy(projectId);

  if (loading) {
    return (
      <div className="mobile-container pt-6">
        <div className="bezel-outer">
          <div className="bezel-inner h-64 animate-pulse p-4" />
        </div>
      </div>
    );
  }

  if (!resolved) {
    return (
      <div className="mobile-container py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          Project Not Found
        </h1>
        <Link
          href="/projects"
          className="mobile-touch-target inline-flex items-center justify-center rounded-full bg-[var(--accent-btn)] px-5 text-xs font-semibold text-[var(--accent-btn-text)]"
        >
          Back to All Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="mobile-container space-y-6 pt-5">
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/projects"
          className="mobile-touch-target inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)]"
        >
          <Icons.CaretLeft size={15} />
          <span>Projects</span>
        </Link>
        <span className="rounded-full border border-[var(--accent-soft-border)] bg-[var(--accent-soft-bg)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--accent-secondary)]">
          {resolved.period}
        </span>
      </div>

      <div className="space-y-2">
        <p className="font-mono text-[11px] text-[var(--accent-primary)]">{resolved.category}</p>
        <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          {resolved.title}
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">{resolved.subtitle}</p>
      </div>

      <div className="bezel-outer">
        <div className="bezel-inner overflow-hidden p-2">
          <img
            src={resolved.previewImage}
            alt={`${resolved.title} preview`}
            className="aspect-[16/9] w-full rounded-xl object-cover object-top"
          />
        </div>
      </div>

      <div className="flex gap-2.5">
        {resolved.liveUrl && (
          <a
            href={resolved.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-touch-target flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--accent-btn)] px-4 text-xs font-semibold text-[var(--accent-btn-text)]"
          >
            <span>Live Demo</span>
            <Icons.ArrowUpRight size={14} />
          </a>
        )}
        {resolved.githubUrl && (
          <a
            href={resolved.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-touch-target flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)]"
          >
            <Icons.GithubLogo size={14} />
            <span>GitHub</span>
          </a>
        )}
      </div>

      <div className="space-y-3">
        <div className="surface-recessed rounded-2xl p-4 space-y-1.5">
          <h2 className="font-display text-sm font-bold text-[var(--text-primary)]">Problem</h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{resolved.problem}</p>
        </div>
        <div className="surface-recessed rounded-2xl p-4 space-y-1.5">
          <h2 className="font-display text-sm font-bold text-[var(--text-primary)]">Solution</h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{resolved.solution}</p>
        </div>
        <div className="surface-recessed rounded-2xl p-4 space-y-1.5">
          <h2 className="font-display text-sm font-bold text-[var(--text-primary)]">Architecture</h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {resolved.architecture}
          </p>
        </div>
      </div>

      <div className="bezel-outer">
        <div className="bezel-inner p-4 space-y-3">
          <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
            Key Capabilities &amp; Outcomes
          </h2>
          <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
            {resolved.features.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <Icons.Check size={14} className="mt-0.5 shrink-0 text-[var(--accent-primary)]" />
                <span>{f}</span>
              </li>
            ))}
            {resolved.outcomes.map((o) => (
              <li key={o} className="flex items-start gap-2">
                <Icons.Sparkle size={14} className="mt-0.5 shrink-0 text-[var(--accent-secondary)]" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {resolved.evidenceImage && (
        <div className="bezel-outer">
          <div className="bezel-inner space-y-2 p-4">
            <h2 className="font-display text-sm font-bold text-[var(--text-primary)]">
              Verification Evidence
            </h2>
            <img
              src={resolved.evidenceImage}
              alt={`${resolved.title} verification evidence`}
              className="aspect-[16/9] w-full rounded-xl object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
}
