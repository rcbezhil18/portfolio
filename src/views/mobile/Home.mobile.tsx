"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import { ActionButton, Icons } from "@/components/shared/BrandIcons";
import { getProjectRoute } from "@/views/desktop/Projects.desktop";

const SHOWCASE_IDS = ["alamaari-interiors", "annapoorna-mithai", "medflix"] as const;

export function HomeMobile() {
  const { bundle } = useAppRuntime();
  const [emailCopied, setEmailCopied] = useState(false);

  const showcaseProjects = useMemo(() => {
    const byId = new Map(bundle.projects.map((p) => [p.id, p]));
    const primary = SHOWCASE_IDS.map((id) => byId.get(id)).filter(
      (p): p is NonNullable<typeof p> => Boolean(p)
    );
    if (primary.length >= 3) return primary;
    const picked = new Set(primary.map((p) => p.id));
    const extras = bundle.projects.filter((p) => p.featured && !picked.has(p.id));
    return [...primary, ...extras].slice(0, 3);
  }, [bundle.projects]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(bundle.profile.emailPrimary);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${bundle.profile.emailPrimary}`;
    }
  };

  return (
    <div className="mobile-container space-y-8 pt-5">
      {/* 1. Compact Editorial Header & Integrated Identity */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div className="flex min-w-0 items-center gap-3.5">
            <img
              src="/images/ezhilarasan-portrait.jpg"
              alt="Ezhilarasan M studio portrait"
              width={56}
              height={56}
              decoding="async"
              className="h-14 w-14 shrink-0 rounded-lg border border-[var(--border-hairline)] object-cover object-top"
            />
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center gap-2">
                <p className="font-display text-base font-medium text-[var(--text-primary)]">
                  {bundle.profile.name}
                </p>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[var(--status-live-text)]"
                />
              </div>
              <p className="text-xs leading-snug text-[var(--text-secondary)]">
                {bundle.profile.programme} CSE, RIT · {bundle.profile.cgpa} CGPA
              </p>
              <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                222 LeetCode · Top 4.86% · IEEE
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-medium text-[var(--status-live-text)]">
            {bundle.profile.availabilityBadge}
          </p>

          <h1 className="font-display text-[32px] font-medium leading-[1.1] tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl">
            Engineering web platforms and applied AI systems
          </h1>

          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {bundle.profile.subheadline}
          </p>
        </div>

        {/* 8px Rectangular Primary & Secondary CTAs (>=44px touch targets) */}
        <div className="flex flex-wrap items-center gap-2.5">
          <Link href="/projects" className="min-w-0 flex-1 sm:flex-initial">
            <ActionButton className="w-full justify-between sm:w-auto">
              Explore {bundle.projects.length} projects
            </ActionButton>
          </Link>

          <Link href="/resume" className="shrink-0">
            <ActionButton variant="secondary" icon={<Icons.FileText size={16} />}>
              Resume
            </ActionButton>
          </Link>
        </div>

        {/* 1-line Stack Summary */}
        <p className="border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--text-muted)]">
          Next.js · React · TypeScript · Firebase · PostgreSQL · Python ML
        </p>
      </section>

      {/* 2. Live Project Showcase (01 Alamaari Interiors, 02 Annapoorna Mithai, 03 Medflix) */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-display text-xl font-medium text-[var(--text-primary)]">
            Live project showcase
          </h2>
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] items-center gap-1 text-xs font-medium text-[var(--accent-link)] hover:underline"
          >
            <span>All {bundle.projects.length} builds</span>
            <Icons.ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {showcaseProjects.map((project, index) => {
            const indexLabel = String(index + 1).padStart(2, "0");
            const isLead = index === 0;
            return (
              <article
                key={project.id}
                className={`arch-card flex flex-col justify-between p-4 ${
                  isLead ? "sm:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-medium tabular-nums text-[var(--text-muted)]">
                        {indexLabel}
                      </span>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {project.period}
                      </span>
                    </div>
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

                  <p className="mt-3 font-mono text-xs text-[var(--accent-link)]">
                    {project.category}
                  </p>
                  <h3 className="mt-1 font-display text-base font-medium text-[var(--text-primary)]">
                    <Link
                      href={getProjectRoute(project.id)}
                      className="transition-colors duration-150 hover:text-[var(--accent-link)]"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
                  <div className="flex min-w-0 flex-wrap gap-1.5">
                    {project.techStack.slice(0, isLead ? 3 : 2).map((tech) => (
                      <span key={tech} className="arch-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live site for ${project.title}`}
                        className="mobile-touch-target inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        <Icons.ArrowUpRight size={16} />
                      </a>
                    )}
                    <Link
                      href={getProjectRoute(project.id)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--text-muted)]"
                    >
                      <span>Case study</span>
                      <Icons.ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Tabular Benchmark Tiles */}
      <section className="space-y-4 border-t border-[var(--border-hairline)] pt-6">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-display text-xl font-medium text-[var(--text-primary)]">
            Engineering benchmarks
          </h2>
          <Link
            href="/experience"
            className="inline-flex min-h-[44px] items-center gap-1 text-xs font-medium text-[var(--accent-link)] hover:underline"
          >
            <span>Journey</span>
            <Icons.ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="arch-card p-3.5">
            <p className="font-display text-2xl font-medium tabular-nums text-[var(--text-primary)]">
              {bundle.projects.length}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">Shipped builds</p>
          </div>
          <div className="arch-card p-3.5">
            <p className="font-display text-2xl font-medium tabular-nums text-[var(--text-primary)]">
              222
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">LeetCode solved</p>
          </div>
          <div className="arch-card p-3.5">
            <p className="font-display text-2xl font-medium tabular-nums text-[var(--text-primary)]">
              {bundle.certifications.length}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">Certifications</p>
          </div>
          <div className="arch-card p-3.5">
            <p className="font-display text-2xl font-medium tabular-nums text-[var(--text-primary)]">
              {bundle.profile.cgpa}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">B.E. CSE CGPA</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {bundle.competitive.map((metric) => (
            <div key={metric.id} className="arch-card flex flex-col justify-between space-y-3 p-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-[var(--text-secondary)]">
                    {metric.platform}
                  </span>
                  <span className="shrink-0 rounded-[4px] border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--status-live-text)]">
                    {metric.percentileOrBadge}
                  </span>
                </div>
                <div>
                  <p className="font-display text-3xl font-medium tabular-nums text-[var(--text-primary)]">
                    {metric.headlineValue}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">{metric.headlineLabel}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 border-t border-[var(--border-hairline)] pt-3">
                {metric.breakdown.map((item) => (
                  <div key={item.label} className="arch-subtle px-2.5 py-2">
                    <p className="text-[11px] text-[var(--text-muted)]">{item.label}</p>
                    <p className="font-mono text-xs font-medium tabular-nums text-[var(--text-primary)]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Quick Contact & CV Block */}
      <section className="arch-card space-y-4 p-4 sm:p-5">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-medium text-[var(--text-primary)]">
            Hire or collaborate
          </h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            Open for software engineering internships and production web deliveries.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <Link
            href="/contact"
            className="mobile-touch-target inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-btn)] px-4 text-xs font-medium text-[var(--accent-btn-text)] transition-colors duration-150 hover:bg-[var(--accent-btn-hover)]"
          >
            <Icons.ChatCircleText size={15} />
            <span>Send message</span>
          </Link>

          <a
            href="/Resume_Ezhilarasan_M.pdf"
            download="Resume_Ezhilarasan_M.pdf"
            className="mobile-touch-target inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
          >
            <Icons.DownloadSimple size={15} />
            <span>Download CV</span>
          </a>
        </div>

        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label="Copy primary email address"
          className="arch-subtle flex min-h-[44px] w-full items-center justify-between gap-2 px-3.5 font-mono text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          <span className="truncate">
            {emailCopied ? `Copied ${bundle.profile.emailPrimary}` : bundle.profile.emailPrimary}
          </span>
          {emailCopied ? (
            <Icons.Check size={15} className="shrink-0 text-[var(--status-live-text)]" />
          ) : (
            <Icons.Copy size={15} className="shrink-0 text-[var(--text-muted)]" />
          )}
        </button>
      </section>
    </div>
  );
}
