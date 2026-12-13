"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import { ActionPill, Icons } from "@/components/shared/BrandIcons";

const STORY_CHAPTERS = [
  {
    id: "builder",
    label: "Live Builder",
    metric: "10+ Production Client Sites",
    detail:
      "Delivered commercial web systems on Firebase Hosting for retail, interiors, fireworks, electronics, and hospitality businesses in Tamil Nadu.",
  },
  {
    id: "algorithms",
    label: "Algorithmist",
    metric: "222 LeetCode · Top 4.86%",
    detail:
      "Consistent algorithmic rigor across Java, C, and Python with a 100% score and 100/100 Top Rank in Gradious Python Assessment.",
  },
  {
    id: "researcher",
    label: "IEEE Researcher",
    metric: "4+ National Awards · IEEE #102259844",
    detail:
      "Presented IEEE conference paper on explainable AI, authored an automated library platform in C, and won 1st Prize in Cybersecurity CTF and Tech Expos.",
  },
] as const;

const CAPABILITIES = [
  {
    title: "Production Web Engineering",
    summary:
      "End-to-end Next.js, React, TypeScript, and Firebase Hosting architectures optimized for Lighthouse speed and real SEO.",
    tags: ["Next.js 16", "TypeScript", "Firebase"],
  },
  {
    title: "Cross-Platform Flutter & REST",
    summary:
      "Consumer Android applications and real-time POS dashboards backed by Cloud Firestore, Node.js, and FastAPI.",
    tags: ["Flutter", "Node.js", "MySQL"],
  },
  {
    title: "Applied ML & Accessibility AI",
    summary:
      "Real-time Sign Language to Speech pipelines (Medflix, Signify) and Scikit-Learn medical diagnostic tooling.",
    tags: ["Python", "MediaPipe", "Scikit-Learn"],
  },
  {
    title: "QA Automation & AppSec",
    summary:
      "Automated multi-browser Selenium regression suites, OWASP-conscious security rules, and CTF security auditing.",
    tags: ["Selenium", "OWASP", "Firestore Rules"],
  },
];

export function HomeDesktop() {
  const { bundle } = useAppRuntime();
  const [chapterIdx, setChapterIdx] = useState(0);
  const [emailCopied, setEmailCopied] = useState(false);

  const featuredProjects = useMemo(
    () => bundle.projects.filter((p) => p.featured).slice(0, 6),
    [bundle.projects]
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(bundle.profile.emailPrimary);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${bundle.profile.emailPrimary}`;
    }
  };

  const activeChapter = STORY_CHAPTERS[chapterIdx];

  return (
    <div className="desktop-container">
      {/* 1. Editorial Obsidian Hero Stage */}
      <section className="desktop-hero-stage grid grid-cols-12 items-center gap-12">
        <div className="col-span-7 space-y-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--status-live-text)]">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>{bundle.profile.availabilityBadge}</span>
          </div>

          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-[var(--text-primary)] xl:text-6xl">
            Engineering Production Web, Mobile &amp; Applied AI Systems.
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)]">
            I am {bundle.profile.name}, a 3rd-year Computer Science undergraduate at {bundle.profile.institution}, shipping fast client platforms and full-stack software across India.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link href="/projects">
              <ActionPill>Explore {bundle.projects.length} Builds</ActionPill>
            </Link>

            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
            >
              <Icons.FileText size={16} />
              <span>ATS Resume</span>
            </Link>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy primary email address"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-soft-border)] hover:text-[var(--text-primary)]"
            >
              {emailCopied ? (
                <>
                  <Icons.Check size={15} className="text-emerald-400" />
                  <span className="text-emerald-400">Copied {bundle.profile.emailPrimary}</span>
                </>
              ) : (
                <>
                  <Icons.Copy size={15} />
                  <span>{bundle.profile.emailPrimary}</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-4 gap-4 border-t border-[var(--border-hairline)] pt-6">
            <div>
              <p className="font-display text-2xl font-bold tabular-nums text-[var(--text-primary)]">
                {bundle.projects.length}
              </p>
              <p className="text-xs text-[var(--text-muted)]">Shipped Builds</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold tabular-nums text-[var(--text-primary)]">
                222
              </p>
              <p className="text-xs text-[var(--text-muted)]">LeetCode Top 4.86%</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold tabular-nums text-[var(--text-primary)]">
                {bundle.certifications.length}
              </p>
              <p className="text-xs text-[var(--text-muted)]">Credentials Verified</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold tabular-nums text-[var(--text-primary)]">
                {bundle.profile.cgpa}
              </p>
              <p className="text-xs text-[var(--text-muted)]">RIT B.E. CSE CGPA</p>
            </div>
          </div>
        </div>

        {/* Right: Double-Bezel Studio Portrait & Interactive Story Card */}
        <div className="col-span-5">
          <div className="bezel-outer">
            <div className="bezel-inner overflow-hidden p-5">
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)]">
                <img
                  src="/images/ezhilarasan-portrait.jpg"
                  alt="Ezhilarasan M studio portrait"
                  width={600}
                  height={620}
                  className="aspect-[4/4.1] w-full object-cover object-top"
                />
                <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3">
                  <div>
                    <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                      {bundle.profile.name}
                    </p>
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      Reg {bundle.profile.registerNumber} · {bundle.profile.location}
                    </p>
                  </div>
                  <span className="rounded-full border border-[var(--accent-soft-border)] bg-[var(--accent-soft-bg)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-secondary)]">
                    IEEE #{bundle.profile.ieeeMemberId.replace(/^#/, "")}
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex gap-1.5 rounded-xl bg-[var(--bg-recessed)] p-1 border border-[var(--border-hairline)]">
                  {STORY_CHAPTERS.map((chap, idx) => (
                    <button
                      key={chap.id}
                      type="button"
                      onClick={() => setChapterIdx(idx)}
                      className={`flex-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        chapterIdx === idx
                          ? "bg-[var(--accent-btn)] text-[var(--accent-btn-text)]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {chap.label}
                    </button>
                  ))}
                </div>

                <div className="surface-recessed rounded-xl p-3.5">
                  <p className="font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                    {activeChapter.metric}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {activeChapter.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Asymmetric Gapless Bento Showcase */}
      <section className="desktop-section-gap border-t border-[var(--border-hairline)]">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              Live Production &amp; Research Showcase
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
              Selected Engineering Builds
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[var(--accent-secondary)] hover:underline"
          >
            <span>View all {bundle.projects.length} projects</span>
            <Icons.ArrowRight size={14} />
          </Link>
        </div>

        <div className="desktop-bento-grid">
          {featuredProjects.map((project, idx) => {
            const spanClass =
              idx === 0 || idx === 3
                ? "col-span-7"
                : idx === 1 || idx === 2
                ? "col-span-5"
                : "col-span-6";
            return (
              <article key={project.id} className={`bezel-outer ${spanClass}`}>
                <div className="bezel-inner flex flex-col justify-between overflow-hidden p-5">
                  <div>
                    <div className="relative mb-4 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)]">
                      <img
                        src={project.previewImage}
                        alt={`${project.title} preview screenshot`}
                        decoding="async"
                        className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                      />
                      {project.liveUrl && (
                        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-black/75 px-3 py-1 font-mono text-[11px] font-medium text-emerald-300 backdrop-blur-sm">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                          Live Production
                        </span>
                      )}
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-xs text-[var(--accent-secondary)]">
                          {project.category} · {project.period}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
                          {project.title}
                        </h3>
                      </div>
                      {project.badge && (
                        <span className="shrink-0 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                          {project.badge}
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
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
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                        >
                          <Icons.ArrowUpRight size={15} />
                        </a>
                      )}
                      <Link
                        href={`/projects/${project.id}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-secondary)] transition-colors hover:bg-[var(--accent-btn)] hover:text-white"
                      >
                        <span>Case Study</span>
                        <Icons.ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Competitive Engineering Telemetry & Capabilities */}
      <section className="desktop-section-gap border-t border-[var(--border-hairline)]">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-5 space-y-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              Verified Coding Benchmarks
            </p>
            <h2 className="font-display text-3xl font-bold text-[var(--text-primary)]">
              Competitive Proof &amp; Practical Execution
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              Backbone metrics combining daily DSA discipline, internship system shipping at AJ Solutions, and national hackathon trophies.
            </p>
            <div className="pt-2">
              <Link href="/experience">
                <ActionPill variant="secondary">Inspect Full Journey</ActionPill>
              </Link>
            </div>
          </div>

          <div className="col-span-7 grid grid-cols-2 gap-4">
            {bundle.competitive.map((metric) => (
              <div key={metric.id} className="bezel-outer">
                <div className="bezel-inner flex flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                        {metric.platform}
                      </span>
                      <span className="rounded-full border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--status-live-text)]">
                        {metric.percentileOrBadge}
                      </span>
                    </div>
                    <p className="mt-3 font-display text-4xl font-bold tabular-nums text-[var(--text-primary)]">
                      {metric.headlineValue}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">{metric.headlineLabel}</p>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[var(--border-hairline)] pt-4">
                    {metric.breakdown.map((b) => (
                      <div key={b.label} className="surface-recessed rounded-lg px-2.5 py-1.5">
                        <p className="text-[11px] text-[var(--text-muted)]">{b.label}</p>
                        <p className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                          {b.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-4 gap-4">
          {CAPABILITIES.map((cap) => (
            <div key={cap.title} className="bezel-outer">
              <div className="bezel-inner flex flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {cap.summary}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[var(--bg-recessed)] px-2 py-0.5 font-mono text-[11px] text-[var(--accent-secondary)] border border-[var(--border-hairline)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Closing Conversion Banner */}
      <section className="pt-4">
        <div className="bezel-outer">
          <div className="bezel-inner flex items-center justify-between gap-8 p-8">
            <div className="max-w-xl space-y-2">
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Ready for Software Engineering Roles &amp; High-Speed Client Delivery
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Explore the full ATS resume, inspect 40 verified certifications, or reach out directly via Email or WhatsApp.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <Link href="/contact">
                <ActionPill>Start Conversation</ActionPill>
              </Link>
              <a
                href="/Resume_Ezhilarasan_M.pdf"
                download="Resume_Ezhilarasan_M.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-recessed)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <Icons.DownloadSimple size={16} />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
