"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import { ActionPill, Icons } from "@/components/shared/BrandIcons";

export function HomeMobile() {
  const { bundle } = useAppRuntime();
  const [emailCopied, setEmailCopied] = useState(false);

  const featuredProjects = useMemo(
    () => bundle.projects.filter((p) => p.featured).slice(0, 6),
    [bundle.projects]
  );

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
    <div className="mobile-container space-y-8 pt-4">
      {/* 1. Thumb-First Mobile Hero & Identity Card */}
      <section className="space-y-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-3 py-1 text-[11px] font-medium text-[var(--status-live-text)]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          <span className="truncate">{bundle.profile.availabilityBadge}</span>
        </div>

        <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Full Stack, Mobile &amp; Applied AI Systems.
        </h1>

        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          {bundle.profile.name} · 3rd-Year CSE at RIT ({bundle.profile.cgpa} CGPA). Building production web platforms and software tools.
        </p>

        {/* Compact Portrait Bezel Card */}
        <div className="bezel-outer">
          <div className="bezel-inner flex items-center gap-4 p-3.5">
            <img
              src="/images/ezhilarasan-portrait.jpg"
              alt="Ezhilarasan M"
              width={72}
              height={72}
              className="h-18 w-18 shrink-0 rounded-2xl object-cover object-top border border-[var(--border-strong)]"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <p className="truncate font-display text-base font-bold text-[var(--text-primary)]">
                {bundle.profile.name}
              </p>
              <p className="truncate font-mono text-xs text-[var(--accent-secondary)]">
                222 LeetCode · Top 4.86%
              </p>
              <p className="truncate text-xs text-[var(--text-muted)]">
                {bundle.projects.length} Builds · {bundle.certifications.length} Certs · IEEE
              </p>
            </div>
          </div>
        </div>

        {/* Thumb-friendly CTA stack */}
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Link href="/projects" className="w-full sm:w-auto">
            <ActionPill className="w-full justify-between">
              Explore {bundle.projects.length} Builds
            </ActionPill>
          </Link>

          <div className="grid grid-cols-2 gap-2.5 sm:flex">
            <Link
              href="/resume"
              className="mobile-touch-target inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)]"
            >
              <Icons.FileText size={15} />
              <span>Resume</span>
            </Link>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="mobile-touch-target inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-4 font-mono text-xs text-[var(--text-secondary)]"
            >
              {emailCopied ? <Icons.Check size={15} className="text-emerald-400" /> : <Icons.Copy size={15} />}
              <span>{emailCopied ? "Copied!" : "Copy Mail"}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Quick Stat Strip */}
      <section className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <div className="surface-recessed rounded-2xl p-3.5">
          <p className="font-display text-2xl font-bold tabular-nums text-[var(--text-primary)]">
            {bundle.projects.length}
          </p>
          <p className="text-xs text-[var(--text-muted)]">Projects Built</p>
        </div>
        <div className="surface-recessed rounded-2xl p-3.5">
          <p className="font-display text-2xl font-bold tabular-nums text-[var(--text-primary)]">
            100%
          </p>
          <p className="text-xs text-[var(--text-muted)]">Gradious Rank #1</p>
        </div>
        <div className="surface-recessed rounded-2xl p-3.5">
          <p className="font-display text-2xl font-bold tabular-nums text-[var(--text-primary)]">
            {bundle.certifications.length}
          </p>
          <p className="text-xs text-[var(--text-muted)]">Certifications</p>
        </div>
        <div className="surface-recessed rounded-2xl p-3.5">
          <p className="font-display text-2xl font-bold tabular-nums text-[var(--text-primary)]">
            {bundle.profile.cgpa}
          </p>
          <p className="text-xs text-[var(--text-muted)]">B.E. CSE CGPA</p>
        </div>
      </section>

      {/* 3. Featured Builds Swipeable Mobile Strip / Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            Featured Live Work
          </h2>
          <Link href="/projects" className="text-xs font-semibold text-[var(--accent-secondary)]">
            View all &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <article key={project.id} className="bezel-outer">
              <div className="bezel-inner flex flex-col justify-between p-4">
                <div>
                  <div className="relative mb-3 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)]">
                    <img
                      src={project.previewImage}
                      alt={`${project.title} preview`}
                      decoding="async"
                      className="aspect-[16/9] w-full object-cover object-top"
                    />
                    {project.liveUrl && (
                      <span className="absolute top-2 left-2 rounded-full border border-emerald-500/40 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                        Live
                      </span>
                    )}
                  </div>

                  <p className="font-mono text-[11px] text-[var(--accent-secondary)]">
                    {project.category} · {project.period}
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3">
                  <div className="flex flex-wrap gap-1">
                    {project.techStack.slice(0, 2).map((t) => (
                      <span
                        key={t}
                        className="rounded bg-[var(--bg-recessed)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/projects/${project.id}`}
                    className="mobile-touch-target inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft-bg)] px-3.5 text-xs font-semibold text-[var(--accent-secondary)]"
                  >
                    <span>Case Study</span>
                    <Icons.ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Competitive Metrics Cards */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
          Coding Benchmarks
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {bundle.competitive.map((metric) => (
            <div key={metric.id} className="bezel-outer">
              <div className="bezel-inner p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                    {metric.platform}
                  </span>
                  <span className="rounded-full bg-[var(--status-live-bg)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--status-live-text)]">
                    {metric.percentileOrBadge}
                  </span>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold tabular-nums text-[var(--text-primary)]">
                    {metric.headlineValue}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">{metric.headlineLabel}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Quick Contact Card */}
      <section className="bezel-outer">
        <div className="bezel-inner space-y-3 p-4">
          <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
            Hire or Collaborate
          </h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            Available for SWE internships and full-stack product builds.
          </p>
          <div className="flex gap-2.5">
            <Link
              href="/contact"
              className="mobile-touch-target flex-1 inline-flex items-center justify-center rounded-full bg-[var(--accent-btn)] px-4 text-xs font-semibold text-[var(--accent-btn-text)]"
            >
              Send Message
            </Link>
            <a
              href="/Resume_Ezhilarasan_M.pdf"
              download="Resume_Ezhilarasan_M.pdf"
              className="mobile-touch-target flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 text-xs font-semibold text-[var(--text-primary)]"
            >
              <Icons.DownloadSimple size={15} />
              <span>PDF CV</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
