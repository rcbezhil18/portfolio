"use client";

import React from "react";
import { useAppRuntime } from "@/lib/viewport";
import { buildCuratedSkillGroups, getCuratedHomepageProjects } from "@/lib/portfolio-curation";
import { Icons } from "@/components/shared/BrandIcons";
import { PageSettle } from "@/components/shared/MotionPrimitives";

export function ResumeDesktop() {
  const { bundle } = useAppRuntime();
  const { profile, projects, experience, competitive, skills } = bundle;

  const curatedBuilds = getCuratedHomepageProjects(projects);
  const skillGroups = buildCuratedSkillGroups(skills, projects);

  return (
    <PageSettle className="desktop-container print-only-clean py-12 space-y-8">
      <header className="no-print flex items-end justify-between gap-6 border-b border-[var(--border-hairline)] pb-6">
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-link)]">
            ATS Resume · {profile.lastUpdated}
          </p>
          <h1 className="font-display text-4xl font-medium tracking-tight text-[var(--text-primary)]">
            Curriculum Vitae
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/Resume_Ezhilarasan_M.pdf"
            download="Resume_Ezhilarasan_M.pdf"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-btn)] px-5 py-2.5 text-sm font-medium text-[var(--accent-btn-text)] transition-colors hover:bg-[var(--accent-btn-hover)]"
          >
            <Icons.DownloadSimple size={16} />
            <span>Download PDF</span>
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
          >
            <Icons.Printer size={16} />
            <span>Print A4</span>
          </button>
        </div>
      </header>

      <article className="atelier-panel mx-auto max-w-4xl space-y-7 p-10">
        <div className="flex items-start justify-between gap-6 border-b border-[var(--border-hairline)] pb-6">
          <div className="space-y-1">
            <h2 className="font-display text-3xl font-medium text-[var(--text-primary)]">
              {profile.name}
            </h2>
            <p className="text-sm font-medium text-[var(--text-secondary)]">
              {profile.programme} {profile.department} ({profile.studyPeriod}) · {profile.institution}
            </p>
            <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
              CGPA {profile.cgpa} · Register {profile.registerNumber} · IEEE{" "}
              {profile.ieeeMemberId}
            </p>
          </div>

          <div className="space-y-1 text-right font-mono text-xs text-[var(--text-secondary)]">
            <p>{profile.emailPrimary}</p>
            <p>{profile.emailAcademic}</p>
            <p className="tabular-nums">{profile.phone}</p>
            <p>{profile.location}</p>
            <p className="text-[var(--accent-link)]">ezhil.tech</p>
          </div>
        </div>

        <section className="space-y-1.5">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-link)]">
            Summary
          </h3>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {profile.careerObjective}
          </p>
        </section>

        <section className="space-y-3 border-t border-[var(--border-hairline)] pt-5">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-link)]">
            Technical Stack
          </h3>
          <div className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-xs">
            {skillGroups.map((g) => (
              <div key={g.id} className="space-y-0.5">
                <p className="font-display font-semibold text-[var(--text-primary)]">{g.title}</p>
                <p className="text-[var(--text-secondary)]">
                  {g.items.map((item) => item.name).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3 border-t border-[var(--border-hairline)] pt-5">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-link)]">
            Selected Shipped Projects
          </h3>
          <div className="space-y-3">
            {curatedBuilds.slice(0, 6).map((p) => (
              <div key={p.id} className="space-y-0.5 text-xs">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-sm font-medium text-[var(--text-primary)]">
                    {p.title}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                    {p.organization} · {p.period}
                  </span>
                </div>
                <p className="text-[var(--text-secondary)]">{p.subtitle}</p>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  Stack: {p.techStack.slice(0, 6).join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3 border-t border-[var(--border-hairline)] pt-5">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-link)]">
            Experience &amp; Awards
          </h3>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-xs">
            {experience.slice(0, 6).map((e) => (
              <div key={e.id} className="space-y-0.5">
                <p className="font-display font-medium text-[var(--text-primary)]">{e.title}</p>
                <p className="font-mono text-[11px] text-[var(--accent-link)]">
                  {e.organization} · {e.period}
                </p>
                {e.highlight && (
                  <p className="font-mono text-[11px] text-[var(--accent-award)]">{e.highlight}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--text-muted)]">
          {competitive.map((c) => (
            <span key={c.id} className="font-mono">
              {c.platform}: {c.headlineValue} ({c.percentileOrBadge})
            </span>
          ))}
        </section>
      </article>
    </PageSettle>
  );
}
