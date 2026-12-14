"use client";

import React from "react";
import { useAppRuntime } from "@/lib/viewport";
import { Icons } from "@/components/shared/BrandIcons";

export function ResumeMobile() {
  const { bundle } = useAppRuntime();
  const { profile, projects, experience, competitive, skills } = bundle;

  return (
    <div className="mobile-container arch-enter space-y-5 pt-5 print-only-clean">
      <header className="no-print space-y-3 border-b border-[var(--border-hairline)] pb-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[var(--accent-link)]">
            ATS resume · December 2026
          </p>
          <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            {profile.name}
          </h1>
          <p className="text-xs text-[var(--text-secondary)]">
            {profile.programme} {profile.department} · CGPA{" "}
            <span className="tabular-nums">{profile.cgpa}</span>
          </p>
        </div>

        <div className="flex gap-2.5">
          <a
            href="/Resume_Ezhilarasan_M.pdf"
            download="Resume_Ezhilarasan_M.pdf"
            className="mobile-touch-target flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-btn)] px-4 text-xs font-medium text-[var(--accent-btn-text)] transition-colors duration-150 hover:bg-[var(--accent-btn-hover)]"
          >
            <Icons.DownloadSimple size={15} />
            <span>Download PDF</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="mobile-touch-target inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
          >
            <Icons.Printer size={15} />
            <span>Print</span>
          </button>
        </div>
      </header>

      <article className="arch-card space-y-6 p-4 sm:p-6">
        <section className="space-y-1.5 border-b border-[var(--border-hairline)] pb-4">
          <h2 className="font-display text-sm font-medium text-[var(--text-primary)]">
            Contact and credentials
          </h2>
          <p className="break-words font-mono text-xs text-[var(--text-secondary)]">
            {profile.emailPrimary} · {profile.emailAcademic}
          </p>
          <p className="font-mono text-xs tabular-nums text-[var(--text-secondary)]">
            {profile.phone} · {profile.location}
          </p>
          <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
            Reg {profile.registerNumber} · IEEE #{profile.ieeeMemberId.replace(/^#/, "")}
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-display text-sm font-medium text-[var(--text-primary)]">
            Career objective
          </h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {profile.careerObjective}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-sm font-medium text-[var(--text-primary)]">
            Highlights and experience
          </h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {experience.slice(0, 6).map((item) => (
              <div key={item.id} className="arch-subtle space-y-1 p-3">
                <p className="font-display text-xs font-medium text-[var(--text-primary)]">
                  {item.title}
                </p>
                <p className="font-mono text-[11px] tabular-nums text-[var(--accent-link)]">
                  {item.organization} · {item.period}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-sm font-medium text-[var(--text-primary)]">
            Key builds ({projects.length})
          </h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {projects.slice(0, 4).map((p) => (
              <div key={p.id} className="arch-subtle space-y-1 p-3 text-xs">
                <p className="font-medium text-[var(--text-primary)]">{p.title}</p>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {p.techStack.slice(0, 3).join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3 border-t border-[var(--border-hairline)] pt-4">
          <h2 className="font-display text-sm font-medium text-[var(--text-primary)]">
            Benchmarks and skills
          </h2>
          <div className="space-y-1.5">
            {competitive.map((c) => (
              <p
                key={c.id}
                className="font-mono text-xs tabular-nums text-[var(--text-secondary)]"
              >
                {c.platform}: {c.headlineValue} {c.headlineLabel} ({c.percentileOrBadge})
              </p>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {skills.slice(0, 14).map((s) => (
              <span key={s.id} className="arch-tag">
                {s.name}
              </span>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
