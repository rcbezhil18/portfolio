"use client";

import React from "react";
import { useAppRuntime } from "@/lib/viewport";
import { buildCuratedSkillGroups, getCuratedHomepageProjects } from "@/lib/portfolio-curation";
import { Icons } from "@/components/shared/BrandIcons";

export function ResumeMobile() {
  const { bundle } = useAppRuntime();
  const { profile, projects, experience, competitive, skills } = bundle;

  const curatedBuilds = getCuratedHomepageProjects(projects);
  const skillGroups = buildCuratedSkillGroups(skills, projects);

  return (
    <div className="mobile-container arch-enter print-only-clean space-y-5 pt-5">
      <header className="no-print space-y-3 border-b border-[var(--border-hairline)] pb-4">
        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-link)]">
            ATS Resume · {profile.lastUpdated}
          </p>
          <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            {profile.name}
          </h1>
          <p className="text-xs text-[var(--text-secondary)]">
            {profile.programme} {profile.department} · CGPA {profile.cgpa}
          </p>
        </div>

        <div className="flex gap-2.5">
          <a
            href="/Resume_Ezhilarasan_M.pdf"
            download="Resume_Ezhilarasan_M.pdf"
            className="mobile-touch-target flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-btn)] px-4 text-xs font-medium text-[var(--accent-btn-text)]"
          >
            <Icons.DownloadSimple size={15} />
            <span>Download PDF</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="mobile-touch-target inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 text-xs font-medium text-[var(--text-primary)]"
          >
            <Icons.Printer size={15} />
            <span>Print</span>
          </button>
        </div>
      </header>

      <article className="atelier-panel space-y-6 p-4 sm:p-6">
        <section className="space-y-1 border-b border-[var(--border-hairline)] pb-4 text-xs">
          <p className="font-mono break-all text-[var(--text-primary)]">
            {profile.emailPrimary} · {profile.phone}
          </p>
          <p className="font-mono text-[var(--text-secondary)]">
            {profile.location} · ezhil.tech
          </p>
          <p className="font-mono text-[11px] text-[var(--text-muted)]">
            Reg {profile.registerNumber} · IEEE {profile.ieeeMemberId}
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-link)]">
            Career Objective
          </h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {profile.careerObjective}
          </p>
        </section>

        <section className="space-y-2.5 border-t border-[var(--border-hairline)] pt-4 text-xs">
          <h2 className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-link)]">
            Technical Stack
          </h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {skillGroups.map((g) => (
              <div key={g.id}>
                <p className="font-display font-medium text-[var(--text-primary)]">{g.title}</p>
                <p className="text-[11px] text-[var(--text-secondary)]">
                  {g.items.slice(0, 5).map((i) => i.name).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-2.5 border-t border-[var(--border-hairline)] pt-4 text-xs">
          <h2 className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-link)]">
            Key Production Systems
          </h2>
          <div className="space-y-2.5">
            {curatedBuilds.slice(0, 5).map((p) => (
              <div key={p.id} className="space-y-0.5">
                <p className="font-display font-medium text-[var(--text-primary)]">{p.title}</p>
                <p className="text-[11px] text-[var(--text-secondary)]">{p.subtitle}</p>
                <p className="font-mono text-[10px] text-[var(--text-muted)]">
                  {p.techStack.slice(0, 4).join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-2.5 border-t border-[var(--border-hairline)] pt-4 text-xs">
          <h2 className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-link)]">
            Experience &amp; Competitive
          </h2>
          {experience.slice(0, 4).map((e) => (
            <div key={e.id} className="space-y-0.5">
              <p className="font-medium text-[var(--text-primary)]">{e.title}</p>
              <p className="font-mono text-[10px] text-[var(--text-muted)]">
                {e.organization} · {e.period}
              </p>
            </div>
          ))}
          <div className="pt-2 font-mono text-[11px] text-[var(--text-secondary)]">
            {competitive.map((c) => `${c.platform}: ${c.headlineValue}`).join(" · ")}
          </div>
        </section>
      </article>
    </div>
  );
}
