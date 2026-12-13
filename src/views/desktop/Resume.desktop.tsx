"use client";

import React from "react";
import { useAppRuntime } from "@/lib/viewport";
import { ActionPill, Icons } from "@/components/shared/BrandIcons";

export function ResumeDesktop() {
  const { bundle } = useAppRuntime();
  const { profile, projects, skills, experience, competitive, certifications } = bundle;

  return (
    <div className="desktop-container py-14 space-y-8 print-only-clean">
      <header className="no-print flex flex-wrap items-center justify-between gap-6 border-b border-[var(--border-hairline)] pb-6">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            ATS Resume · Verified December 2026
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[var(--text-primary)]">
            Curriculum Vitae
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
          >
            <Icons.Printer size={16} />
            <span>Print CV</span>
          </button>

          <a href="/Resume_Ezhilarasan_M.pdf" download="Resume_Ezhilarasan_M.pdf">
            <ActionPill icon={<Icons.DownloadSimple size={15} weight="bold" />}>
              Download Official PDF
            </ActionPill>
          </a>
        </div>
      </header>

      {/* Structured Paper / Sheet Container */}
      <article className="bezel-outer">
        <div className="bezel-inner space-y-8 p-10">
          {/* Identity Banner */}
          <div className="flex items-start justify-between gap-6 border-b border-[var(--border-hairline)] pb-6">
            <div className="space-y-1.5">
              <h2 className="font-display text-3xl font-bold text-[var(--text-primary)]">
                {profile.name}
              </h2>
              <p className="text-sm font-semibold text-[var(--accent-primary)]">
                {profile.programme} · {profile.institution}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Reg No: {profile.registerNumber} · Study Period: {profile.studyPeriod} · CGPA: {profile.cgpa} · IEEE #{profile.ieeeMemberId.replace(/^#/, "")}
              </p>
            </div>

            <div className="space-y-1 text-right font-mono text-xs text-[var(--text-secondary)]">
              <p>{profile.emailPrimary}</p>
              <p>{profile.emailAcademic}</p>
              <p>{profile.phone}</p>
              <p>{profile.location}</p>
            </div>
          </div>

          {/* Career Objective */}
          <section className="space-y-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              Professional Objective
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {profile.careerObjective}
            </p>
          </section>

          {/* Experience & Recognition */}
          <section className="space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              Internships, Recognition &amp; Academic Milestones
            </h3>
            <div className="space-y-3">
              {experience.slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-6 border-b border-[var(--border-hairline)] pb-3 last:border-0"
                >
                  <div className="space-y-1">
                    <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {item.title} · <span className="font-normal text-[var(--text-secondary)]">{item.organization}</span>
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-[var(--text-muted)]">
                    {item.period}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Key Projects */}
          <section className="space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              Selected Engineering Projects ({projects.length} Total)
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {projects.slice(0, 6).map((proj) => (
                <div key={proj.id} className="surface-recessed rounded-xl p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {proj.title}
                    </p>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {proj.period}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">{proj.subtitle}</p>
                  <p className="font-mono text-[11px] text-[var(--accent-secondary)]">
                    {proj.techStack.slice(0, 4).join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Competitive Benchmarks & Stack */}
          <div className="grid grid-cols-12 gap-6">
            <section className="col-span-7 space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                Technical Proficiencies
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s) => (
                  <span
                    key={s.id}
                    className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </section>

            <section className="col-span-5 space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                Coding &amp; Certifications
              </h3>
              <div className="space-y-2">
                {competitive.map((c) => (
                  <div key={c.id} className="surface-recessed rounded-xl px-3.5 py-2">
                    <p className="font-display text-xs font-bold text-[var(--text-primary)]">
                      {c.platform}: {c.headlineValue} {c.headlineLabel}
                    </p>
                    <p className="font-mono text-[11px] text-[var(--accent-secondary)]">
                      {c.percentileOrBadge}
                    </p>
                  </div>
                ))}
                <p className="text-xs text-[var(--text-secondary)]">
                  + {certifications.length} verified certificates (NPTEL Elite, AWS, Oracle Cloud GenAI, UiPath).
                </p>
              </div>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
