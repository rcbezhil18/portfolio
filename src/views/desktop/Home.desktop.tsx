"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import { ActionButton, Icons } from "@/components/shared/BrandIcons";
import { getProjectRoute } from "@/views/desktop/Projects.desktop";
import type { ProjectItem } from "@/types/portfolio";

const CAPABILITIES = [
  {
    index: "01",
    title: "Production web engineering",
    summary:
      "End-to-end Next.js, React, TypeScript, and Firebase Hosting architectures tuned for Lighthouse speed and technical SEO.",
    tags: ["Next.js 16", "TypeScript", "Firebase"],
  },
  {
    index: "02",
    title: "Commerce, POS & REST APIs",
    summary:
      "Omnichannel storefronts, Shopify GraphQL integrations, and counter POS billing backed by Cloud Firestore, Node.js, and PostgreSQL.",
    tags: ["Shopify API", "Node.js", "PostgreSQL"],
  },
  {
    index: "03",
    title: "Applied ML & edge vision",
    summary:
      "Client-side Sign Language translation at 28.5 FPS (Signify), Gemini OCR medical workflows (Medflix), and Scikit-Learn models.",
    tags: ["MediaPipe", "Gemini API", "Scikit-Learn"],
  },
  {
    index: "04",
    title: "QA automation & security",
    summary:
      "Automated Selenium Page Object Model suites, hardened Firestore security rules, and CTF vulnerability analysis.",
    tags: ["Selenium", "Firestore Rules", "OWASP"],
  },
];

function resolveOrderedProjects(
  projects: ProjectItem[],
  preferredIds: string[],
  excludeIds: Set<string>,
  count: number
): ProjectItem[] {
  const byId = new Map(projects.map((p) => [p.id, p]));
  const picked: ProjectItem[] = [];
  const used = new Set(excludeIds);

  for (const id of preferredIds) {
    const match = byId.get(id);
    if (match && !used.has(match.id)) {
      picked.push(match);
      used.add(match.id);
    }
  }

  for (const proj of projects) {
    if (picked.length >= count) break;
    if (!used.has(proj.id)) {
      picked.push(proj);
      used.add(proj.id);
    }
  }

  return picked.slice(0, count);
}

export function HomeDesktop() {
  const { bundle } = useAppRuntime();
  const [emailCopied, setEmailCopied] = useState(false);

  const { heroProjects, secondaryProjects } = useMemo(() => {
    const hero = resolveOrderedProjects(
      bundle.projects,
      ["alamaari-interiors", "annapoorna-mithai", "medflix"],
      new Set(),
      3
    );
    const heroIds = new Set(hero.map((p) => p.id));
    const secondary = resolveOrderedProjects(
      bundle.projects,
      ["signify", "faces-analytics", "crackers-falls"],
      heroIds,
      3
    );
    return { heroProjects: hero, secondaryProjects: secondary };
  }, [bundle.projects]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(bundle.profile.emailPrimary);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${bundle.profile.emailPrimary}`;
    }
  };

  const leadProject = heroProjects[0];
  const sideProjects = heroProjects.slice(1, 3);
  const signifyLead = secondaryProjects[0];
  const secondaryPair = secondaryProjects.slice(1, 3);

  return (
    <div className="desktop-container">
      {/* 1. Asymmetric 5 / 7 Architectural Hero Stage */}
      <section className="desktop-hero-stage grid grid-cols-12 items-center gap-10">
        <div className="col-span-5 space-y-6">
          {/* Compact 64px rounded-lg studio portrait beside identity/degree/location */}
          <div className="flex items-center gap-4">
            <img
              src="/images/ezhilarasan-portrait.jpg"
              alt="Ezhilarasan M studio portrait"
              width={64}
              height={64}
              className="h-16 w-16 shrink-0 rounded-lg border border-[var(--border-hairline)] object-cover object-top"
            />
            <div className="min-w-0 space-y-1">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                {bundle.profile.programme} {bundle.profile.department}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                <span>{bundle.profile.location}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>Open for roles &amp; builds</span>
              </p>
            </div>
          </div>

          <h1 className="font-display text-[2.5rem] xl:text-[2.75rem] font-medium leading-[1.08] tracking-[-0.025em] text-[var(--text-primary)]">
            Ezhilarasan M. Engineering web platforms &amp; applied AI systems.
          </h1>

          <p className="max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Shipping production client storefronts, full-stack retail software, and offline edge computer vision at {bundle.profile.institution}.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="/projects">
              <ActionButton variant="primary">Explore Projects</ActionButton>
            </Link>

            <Link href="/resume">
              <ActionButton variant="secondary" icon={<Icons.FileText size={16} />}>
                Resume
              </ActionButton>
            </Link>
          </div>

          {/* Clean 1-line inline stack indicator */}
          <p className="border-l-2 border-[var(--accent-primary)] pl-3 font-mono text-xs whitespace-nowrap text-[var(--text-secondary)]">
            Next.js 16 · React 19 · TypeScript · Firebase · ML
          </p>

          {/* Tabular-nums metrics strip */}
          <div className="grid grid-cols-4 gap-4 border-t border-[var(--border-hairline)] pt-5">
            <div>
              <p className="font-display text-2xl font-medium tabular-nums text-[var(--text-primary)]">
                {bundle.projects.length}
              </p>
              <p className="text-xs text-[var(--text-muted)]">Builds</p>
            </div>
            <div>
              <p className="font-display text-2xl font-medium tabular-nums text-[var(--text-primary)]">
                222
              </p>
              <p className="text-xs text-[var(--text-muted)]">LeetCode</p>
            </div>
            <div>
              <p className="font-display text-2xl font-medium tabular-nums text-[var(--text-primary)]">
                {bundle.certifications.length}
              </p>
              <p className="text-xs text-[var(--text-muted)]">Certs</p>
            </div>
            <div>
              <p className="font-display text-2xl font-medium tabular-nums text-[var(--text-primary)]">
                {bundle.profile.cgpa}
              </p>
              <p className="text-xs text-[var(--text-muted)]">GPA</p>
            </div>
          </div>
        </div>

        {/* Right (col-span-7): Asymmetric 3-Card Live Project Bento above the fold */}
        <div className="col-span-7 space-y-3">
          {leadProject && (
            <article className="arch-card p-3.5 hover:border-[var(--border-strong)]">
              <div className="mb-2.5 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="font-mono text-xs font-medium tabular-nums text-[var(--accent-link)]">
                    01
                  </span>
                  <Link
                    href={getProjectRoute(leadProject.id)}
                    className="truncate font-display text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent-link)]"
                  >
                    {leadProject.title}
                  </Link>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {leadProject.badge && (
                    <span className="arch-tag">{leadProject.badge}</span>
                  )}
                  {leadProject.liveUrl && (
                    <a
                      href={leadProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live site for ${leadProject.title}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <Icons.ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>

              <Link
                href={getProjectRoute(leadProject.id)}
                className="block overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
              >
                <img
                  src={leadProject.previewImage}
                  alt={`${leadProject.title} preview screenshot`}
                  decoding="async"
                  className="aspect-[16/8.2] w-full object-cover object-top"
                />
              </Link>

              <div className="mt-2.5 flex items-center justify-between gap-4">
                <p className="truncate text-xs text-[var(--text-secondary)]">
                  {leadProject.subtitle}
                </p>
                <Link
                  href={getProjectRoute(leadProject.id)}
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[var(--accent-link)] hover:underline"
                >
                  <span>Case study</span>
                  <Icons.ArrowRight size={12} />
                </Link>
              </div>
            </article>
          )}

          <div className="grid grid-cols-2 gap-3">
            {sideProjects.map((project, idx) => (
              <article
                key={project.id}
                className="arch-card flex flex-col justify-between p-3 hover:border-[var(--border-strong)]"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="font-mono text-xs font-medium tabular-nums text-[var(--accent-link)]">
                        {String(idx + 2).padStart(2, "0")}
                      </span>
                      <Link
                        href={getProjectRoute(project.id)}
                        className="truncate font-display text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent-link)]"
                      >
                        {project.title.split(":")[0].trim()}
                      </Link>
                    </div>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live site for ${project.title}`}
                        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        <Icons.ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>

                  <Link
                    href={getProjectRoute(project.id)}
                    className="block overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
                  >
                    <img
                      src={project.previewImage}
                      alt={`${project.title} preview screenshot`}
                      decoding="async"
                      className="aspect-[16/9] w-full object-cover object-top"
                    />
                  </Link>
                </div>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                    {project.badge ?? project.category}
                  </span>
                  <Link
                    href={getProjectRoute(project.id)}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[var(--accent-link)] hover:underline"
                  >
                    <span>Inspect</span>
                    <Icons.ArrowRight size={12} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Asymmetric Additional Engineering Builds (Signify, FACES, Crackers Falls) */}
      <section className="desktop-section-gap border-t border-[var(--border-hairline)]">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-mono text-xs font-medium text-[var(--text-muted)]">
              Featured builds 04 to 06
            </p>
            <h2 className="font-display text-3xl font-medium text-[var(--text-primary)]">
              Additional production &amp; applied AI systems
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[var(--accent-link)] hover:underline"
          >
            <span>View all {bundle.projects.length} builds</span>
            <Icons.ArrowRight size={14} />
          </Link>
        </div>

        <div className="desktop-bento-grid">
          {signifyLead && (
            <article className="arch-card col-span-12 grid grid-cols-12 gap-6 p-5 hover:border-[var(--border-strong)]">
              <Link
                href={getProjectRoute(signifyLead.id)}
                className="col-span-7 block overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
              >
                <img
                  src={signifyLead.previewImage}
                  alt={`${signifyLead.title} preview screenshot`}
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover object-top"
                />
              </Link>

              <div className="col-span-5 flex flex-col justify-between py-1">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium tabular-nums text-[var(--accent-link)]">
                      04 · {signifyLead.category}
                    </span>
                    {signifyLead.badge && (
                      <span className="arch-tag">{signifyLead.badge}</span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-medium text-[var(--text-primary)]">
                    {signifyLead.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {signifyLead.description}
                  </p>
                </div>

                <div className="mt-6 space-y-4 border-t border-[var(--border-hairline)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {signifyLead.techStack.slice(0, 4).map((tech) => (
                      <span key={tech} className="arch-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <Link
                      href={getProjectRoute(signifyLead.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-link)] hover:underline"
                    >
                      <span>Read case study</span>
                      <Icons.ArrowRight size={14} />
                    </Link>

                    {signifyLead.liveUrl && (
                      <a
                        href={signifyLead.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
                      >
                        <span>Live deployment</span>
                        <Icons.ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          )}

          {secondaryPair.map((project, idx) => (
            <article
              key={project.id}
              className={`arch-card flex flex-col justify-between p-5 hover:border-[var(--border-strong)] ${
                idx === 0 ? "col-span-7" : "col-span-5"
              }`}
            >
              <div>
                <Link
                  href={getProjectRoute(project.id)}
                  className="mb-4 block overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
                >
                  <img
                    src={project.previewImage}
                    alt={`${project.title} preview screenshot`}
                    decoding="async"
                    className="aspect-[16/9] w-full object-cover object-top"
                  />
                </Link>

                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium tabular-nums text-[var(--accent-link)]">
                    {String(idx + 5).padStart(2, "0")} · {project.category}
                  </span>
                  {project.badge && <span className="arch-tag">{project.badge}</span>}
                </div>

                <h3 className="mt-1.5 font-display text-xl font-medium text-[var(--text-primary)]">
                  {project.title}
                </h3>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span key={tech} className="arch-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live site for ${project.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <Icons.ArrowUpRight size={14} />
                    </a>
                  )}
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
      </section>

      {/* 3. Hairline-Divided Core Capabilities Band */}
      <section className="desktop-section-gap border-t border-[var(--border-hairline)]">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-mono text-xs font-medium text-[var(--text-muted)]">
              Core capabilities
            </p>
            <h2 className="font-display text-3xl font-medium text-[var(--text-primary)]">
              Systems engineered end to end
            </h2>
          </div>
          <Link
            href="/skills"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-link)] hover:underline"
          >
            <span>Inspect {bundle.skills.length} verified skills</span>
            <Icons.ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-4 divide-x divide-[var(--border-hairline)] overflow-hidden rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {CAPABILITIES.map((cap) => (
            <div key={cap.index} className="flex flex-col justify-between p-6">
              <div>
                <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  {cap.index}
                </span>
                <h3 className="mt-2 font-display text-base font-medium text-[var(--text-primary)]">
                  {cap.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {cap.summary}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-hairline)]">
                {cap.tags.map((tag) => (
                  <span key={tag} className="arch-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Clean Competitive Telemetry Cards */}
      <section className="desktop-section-gap border-t border-[var(--border-hairline)]">
        <div className="grid grid-cols-12 items-start gap-8">
          <div className="col-span-4 space-y-4">
            <p className="font-mono text-xs font-medium text-[var(--text-muted)]">
              Competitive telemetry
            </p>
            <h2 className="font-display text-3xl font-medium text-[var(--text-primary)]">
              Verified coding &amp; placement benchmarks
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              Consistent algorithmic execution alongside internship delivery at AJ Solutions and national hackathon prizes.
            </p>
            <div className="pt-2">
              <Link href="/experience">
                <ActionButton variant="secondary">Inspect journey</ActionButton>
              </Link>
            </div>
          </div>

          <div className="col-span-8 grid grid-cols-2 gap-5">
            {bundle.competitive.map((metric) => (
              <div
                key={metric.id}
                className="arch-card flex flex-col justify-between p-6 hover:border-[var(--border-strong)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-[var(--text-secondary)]">
                      {metric.platform}
                    </span>
                    <span className="shrink-0 whitespace-nowrap rounded-[4px] border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--status-live-text)]">
                      {metric.percentileOrBadge}
                    </span>
                  </div>
                  <p className="mt-4 font-display text-4xl font-medium tabular-nums text-[var(--text-primary)]">
                    {metric.headlineValue}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{metric.headlineLabel}</p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[var(--border-hairline)] pt-4">
                  {metric.breakdown.map((b) => (
                    <div key={b.label} className="arch-subtle px-3 py-2">
                      <p className="text-[11px] text-[var(--text-muted)]">{b.label}</p>
                      <p className="font-mono text-xs font-medium tabular-nums text-[var(--text-primary)]">
                        {b.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sharp Closing CTA Band */}
      <section className="pt-4">
        <div className="arch-card flex flex-wrap items-center justify-between gap-6 p-8">
          <div className="max-w-lg space-y-2">
            <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
              Ready for software engineering internships &amp; product builds
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Inspect the ATS resume, verify {bundle.certifications.length} credentials, or reach out directly via email or WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy primary email address"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-mono text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {emailCopied ? (
                <>
                  <Icons.Check size={15} className="text-[var(--status-live-text)]" />
                  <span className="text-[var(--status-live-text)]">Copied email</span>
                </>
              ) : (
                <>
                  <Icons.Copy size={15} />
                  <span>{bundle.profile.emailPrimary}</span>
                </>
              )}
            </button>

            <a
              href="/Resume_Ezhilarasan_M.pdf"
              download="Resume_Ezhilarasan_M.pdf"
            >
              <ActionButton variant="secondary" icon={<Icons.DownloadSimple size={16} />}>
                Download PDF
              </ActionButton>
            </a>

            <Link href="/contact">
              <ActionButton variant="accent">Start conversation</ActionButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
