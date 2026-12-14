"use client";

import React, { useMemo, useState } from "react";
import { useAppRuntime } from "@/lib/viewport";
import { Icons } from "@/components/shared/BrandIcons";
import { LightboxModal } from "@/components/shared/MotionPrimitives";
import type { ExperienceType } from "@/types/portfolio";

const MOBILE_FILTERS: Array<{ id: "all" | ExperienceType; label: string }> = [
  { id: "all", label: "All" },
  { id: "internship", label: "Internship" },
  { id: "hackathon", label: "Hackathons" },
  { id: "competition", label: "CTF & Awards" },
  { id: "education", label: "Education" },
];

export function ExperienceMobile() {
  const { bundle } = useAppRuntime();
  const { profile, experience } = bundle;
  const [filter, setFilter] = useState<"all" | ExperienceType>("all");
  const [lightbox, setLightbox] = useState<{
    url: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  const filtered = useMemo(() => {
    if (filter === "all") return experience;
    return experience.filter((e) => e.type === filter);
  }, [experience, filter]);

  return (
    <div className="mobile-container arch-enter space-y-5 pt-5">
      <header className="space-y-1.5 border-b border-[var(--border-hairline)] pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-link)]">
          2024 – 2028 Chronicle
        </p>
        <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
          Experience &amp; Awards
        </h1>
      </header>

      <div className="atelier-panel space-y-2 p-4 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display font-medium text-[var(--text-primary)]">
            {profile.programme} {profile.department}
          </span>
          <span className="font-mono font-semibold tabular-nums text-[var(--accent-link)]">
            CGPA {profile.cgpa}
          </span>
        </div>
        <p className="text-[11px] text-[var(--text-secondary)]">{profile.institution}</p>
        <p className="font-mono text-[10px] text-[var(--text-muted)]">
          Reg {profile.registerNumber} · IEEE {profile.ieeeMemberId}
        </p>
      </div>

      <div className="mobile-scroll-strip">
        {MOBILE_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`mobile-scroll-card inline-flex min-h-[40px] items-center rounded-lg border px-3 text-xs font-medium ${
              filter === f.id
                ? "border-[var(--accent-primary)] bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((item) => (
          <article key={item.id} className="atelier-panel space-y-3 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] tabular-nums text-[var(--accent-link)]">
                {item.period}
              </span>
              {item.highlight && <span className="atelier-award-badge">{item.highlight}</span>}
            </div>

            <div className="space-y-0.5">
              <h2 className="font-display text-base font-medium text-[var(--text-primary)]">
                {item.title}
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                {item.organization} · {item.location}
              </p>
            </div>

            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {item.description}
            </p>

            {item.evidenceImage && (
              <div className="atelier-frame">
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      url: item.evidenceImage!,
                      title: item.title,
                      subtitle: `${item.organization} · ${item.period}`,
                    })
                  }
                  className="atelier-frame-inner relative block w-full"
                >
                  <img
                    src={item.evidenceImage}
                    alt={`${item.title} evidence`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded bg-black/75 px-2 py-1 font-mono text-[10px] text-white">
                    <Icons.Eye size={11} />
                    <span>View proof</span>
                  </span>
                </button>
              </div>
            )}

            <div className="flex flex-wrap gap-1 pt-1">
              {item.skills.slice(0, 4).map((s) => (
                <span key={s} className="atelier-tag">
                  {s}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <LightboxModal
        imageUrl={lightbox?.url ?? null}
        title={lightbox?.title}
        subtitle={lightbox?.subtitle}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}
