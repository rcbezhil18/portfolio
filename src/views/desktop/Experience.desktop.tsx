"use client";

import React, { useMemo, useState } from "react";
import { useAppRuntime } from "@/lib/viewport";
import { Icons } from "@/components/shared/BrandIcons";
import { LightboxModal, PageSettle, Reveal } from "@/components/shared/MotionPrimitives";
import type { ExperienceType } from "@/types/portfolio";

const TYPE_FILTERS: Array<{ id: "all" | ExperienceType; label: string }> = [
  { id: "all", label: "All Milestones" },
  { id: "internship", label: "Internship" },
  { id: "hackathon", label: "Hackathons & Expos" },
  { id: "competition", label: "Competitions & CTF" },
  { id: "education", label: "Education" },
  { id: "leadership", label: "Leadership & Research" },
];

export function ExperienceDesktop() {
  const { bundle } = useAppRuntime();
  const { profile, experience, competitive } = bundle;
  const [filter, setFilter] = useState<"all" | ExperienceType>("all");
  const [lightbox, setLightbox] = useState<{
    url: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  const filtered = useMemo(() => {
    if (filter === "all") return experience;
    if (filter === "leadership") {
      return experience.filter(
        (e) => e.type === "leadership" || e.type === "peer-teaching" || e.type === "paper"
      );
    }
    return experience.filter((e) => e.type === filter);
  }, [experience, filter]);

  return (
    <PageSettle className="desktop-container py-12 space-y-10">
      <header className="space-y-2.5 border-b border-[var(--border-hairline)] pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-link)]">
          Career Chronicle · 2024 – 2028
        </p>
        <h1 className="font-display text-4xl font-medium tracking-tight text-[var(--text-primary)]">
          Experience, Academic Standing &amp; Recognition
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
          Chronological record of verified industry internships, client deliveries, national hackathons,
          CTF competition wins, and academic engineering at {profile.institution}.
        </p>
      </header>

      <div className="grid grid-cols-12 items-start gap-12">
        {/* Sticky Academic & Credentials Dossier Sidebar */}
        <aside className="col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="atelier-panel space-y-5 p-6">
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Degree &amp; Verification
              </p>
              <h2 className="font-display text-lg font-medium text-[var(--text-primary)]">
                {profile.programme} {profile.department}
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">{profile.institution}</p>
            </div>

            <div className="space-y-2.5 border-t border-[var(--border-hairline)] pt-4 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-[var(--text-muted)]">Cohort</span>
                <span className="font-mono tabular-nums text-[var(--text-primary)]">
                  {profile.studyPeriod}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[var(--text-muted)]">Academic CGPA</span>
                <span className="font-mono font-semibold tabular-nums text-[var(--accent-link)]">
                  {profile.cgpa}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[var(--text-muted)]">Register No.</span>
                <span className="font-mono tabular-nums text-[var(--text-primary)]">
                  {profile.registerNumber}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[var(--text-muted)]">IEEE Member ID</span>
                <span className="font-mono tabular-nums text-[var(--text-primary)]">
                  {profile.ieeeMemberId}
                </span>
              </div>
            </div>
          </div>

          <div className="atelier-panel space-y-3 p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              Algorithmic Practice
            </p>
            {competitive.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3 first:border-t-0 first:pt-0"
              >
                <div>
                  <p className="font-display text-sm font-medium text-[var(--text-primary)]">
                    {c.platform}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">{c.percentileOrBadge}</p>
                </div>
                <span className="font-mono text-sm font-semibold tabular-nums text-[var(--accent-link)]">
                  {c.headlineValue}
                </span>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Chronological Timeline Feed */}
        <div className="col-span-8 space-y-6">
          <div className="flex flex-wrap gap-1.5">
            {TYPE_FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-[var(--accent-primary)] bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
            {filtered.map((item, idx) => (
              <Reveal key={item.id} delay={Math.min(idx * 0.04, 0.2)}>
                <article className="space-y-4 py-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <p className="font-mono text-xs font-medium tabular-nums text-[var(--accent-link)]">
                        {item.period}
                      </p>
                      <h2 className="font-display text-xl font-medium text-[var(--text-primary)]">
                        {item.title}
                      </h2>
                      <p className="text-xs text-[var(--text-muted)]">
                        {item.organization} · {item.location}
                      </p>
                    </div>
                    {item.highlight && (
                      <span className="atelier-award-badge">{item.highlight}</span>
                    )}
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>

                  {item.evidenceImage && (
                    <div className="atelier-frame max-w-md">
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            url: item.evidenceImage!,
                            title: item.title,
                            subtitle: `${item.organization} · ${item.period}`,
                          })
                        }
                        className="atelier-frame-inner group relative block w-full"
                        aria-label={`Inspect evidence photo for ${item.title}`}
                      >
                        <img
                          src={item.evidenceImage}
                          alt={`${item.title} verification evidence`}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md bg-black/75 px-2.5 py-1 font-mono text-[10px] text-white">
                          <Icons.Eye size={12} />
                          <span>Zoom evidence</span>
                        </span>
                      </button>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {item.skills.map((s) => (
                        <span key={s} className="atelier-tag">
                          {s}
                        </span>
                      ))}
                    </div>

                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-link)] hover:underline"
                      >
                        <span>Verified link</span>
                        <Icons.ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <LightboxModal
        imageUrl={lightbox?.url ?? null}
        title={lightbox?.title}
        subtitle={lightbox?.subtitle}
        onClose={() => setLightbox(null)}
      />
    </PageSettle>
  );
}
