"use client";

import React from "react";
import { useAppRuntime } from "@/lib/viewport";
import { Icons } from "@/components/shared/BrandIcons";

export function ResumeMobile() {
  const { bundle } = useAppRuntime();
  const { profile, projects, experience, competitive, skills } = bundle;

  return (
    <div className="mobile-container space-y-5 pt-5 print-only-clean">
      <header className="no-print space-y-3">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            ATS Resume · Dec 2026
          </p>
          <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            {profile.name}
          </h1>
          <p className="text-xs text-[var(--text-secondary)]">
            {profile.programme} · CGPA {profile.cgpa}
          </p>
        </div>

        <div className="flex gap-2.5">
          <a
            href="/Resume_Ezhilarasan_M.pdf"
            download="Resume_Ezhilarasan_M.pdf"
            className="mobile-touch-target flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--accent-btn)] px-4 text-xs font-semibold text-[var(--accent-btn-text)]"
          >
            <Icons.DownloadSimple size={15} />
            <span>Download PDF</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="mobile-touch-target inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)]"
          >
            <Icons.Printer size={15} />
            <span>Print</span>
          </button>
        </div>
      </header>

      <div className="bezel-outer">
        <div className="bezel-inner space-y-5 p-4">
          <section className="space-y-1 border-b border-[var(--border-hairline)] pb-4">
            <h2 className="font-mono text-[11px] uppercase text-[var(--accent-primary)]">
              Contact &amp; Credentials
            </h2>
            <p className="font-mono text-xs text-[var(--text-secondary)]">{profile.emailPrimary}</p>
            <p className="font-mono text-xs text-[var(--text-secondary)]">{profile.phone}</p>
            <p className="text-xs text-[var(--text-muted)]">
              Reg {profile.registerNumber} · IEEE #{profile.ieeeMemberId.replace(/^#/, "")}
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="font-mono text-[11px] uppercase text-[var(--accent-primary)]">
              Objective
            </h2>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {profile.careerObjective}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-[11px] uppercase text-[var(--accent-primary)]">
              Highlights &amp; Experience
            </h2>
            {experience.slice(0, 5).map((item) => (
              <div key={item.id} className="surface-recessed rounded-xl p-3 space-y-1">
                <p className="font-display text-xs font-bold text-[var(--text-primary)]">
                  {item.title}
                </p>
                <p className="font-mono text-[10px] text-[var(--accent-secondary)]">
                  {item.organization} · {item.period}
                </p>
              </div>
            ))}
          </section>

          <section className="space-y-2">
            <h2 className="font-mono text-[11px] uppercase text-[var(--accent-primary)]">
              Key Builds ({projects.length})
            </h2>
            <div className="space-y-2">
              {projects.slice(0, 4).map((p) => (
                <div key={p.id} className="text-xs">
                  <span className="font-semibold text-[var(--text-primary)]">{p.title}</span>
                  <span className="text-[var(--text-muted)]"> · {p.techStack.slice(0, 3).join(", ")}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="font-mono text-[11px] uppercase text-[var(--accent-primary)]">
              Benchmarks &amp; Skills
            </h2>
            {competitive.map((c) => (
              <p key={c.id} className="font-mono text-xs text-[var(--text-secondary)]">
                {c.platform}: {c.headlineValue} {c.headlineLabel} ({c.percentileOrBadge})
              </p>
            ))}
            <div className="flex flex-wrap gap-1 pt-1">
              {skills.slice(0, 12).map((s) => (
                <span
                  key={s.id}
                  className="rounded bg-[var(--bg-recessed)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                >
                  {s.name}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
