"use client";

import React, { useMemo, useState } from "react";
import { useAppRuntime } from "@/lib/viewport";
import { Icons } from "@/components/shared/BrandIcons";
import { CertificationPreviewPlate } from "@/components/shared/CertificationVisual";
import { LightboxModal } from "@/components/shared/MotionPrimitives";
import type { CertificationGroup } from "@/types/portfolio";

const GROUPS: Array<{ id: "all" | CertificationGroup; label: string }> = [
  { id: "all", label: "All" },
  { id: "nptel-swayam", label: "NPTEL / SWAYAM" },
  { id: "cloud-ai", label: "Cloud & AI" },
  { id: "dev-dsa", label: "Dev & DSA" },
  { id: "enterprise-automation", label: "Enterprise" },
  { id: "workshop", label: "Workshops" },
  { id: "membership", label: "Memberships" },
];

export function CertificationsMobile() {
  const { bundle } = useAppRuntime();
  const [group, setGroup] = useState<"all" | CertificationGroup>("all");
  const [query, setQuery] = useState("");
  const [lightbox, setLightbox] = useState<{
    url: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bundle.certifications.filter((c) => {
      if (group !== "all" && c.group !== group) return false;
      if (!q) return true;
      return `${c.title} ${c.issuer} ${c.period}`.toLowerCase().includes(q);
    });
  }, [bundle.certifications, group, query]);

  return (
    <div className="mobile-container arch-enter space-y-5 pt-5">
      <header className="space-y-1.5 border-b border-[var(--border-hairline)] pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-link)]">
          Verified Registry · {bundle.certifications.length} Credentials
        </p>
        <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
          Certifications
        </h1>
      </header>

      <div className="space-y-3">
        <div className="relative">
          <Icons.MagnifyingGlass
            size={16}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search certificates or issuer..."
            aria-label="Search certificates"
            className="mobile-touch-target w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] pr-3 pl-9 text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>

        <div className="mobile-scroll-strip">
          {GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroup(g.id)}
              className={`mobile-scroll-card inline-flex min-h-[40px] items-center rounded-lg border px-3 text-xs font-medium ${
                group === g.id
                  ? "border-[var(--accent-primary)] bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {filtered.map((cert) => (
          <article key={cert.id} className="atelier-panel flex flex-col justify-between p-3.5">
            <div className="space-y-2.5">
              <CertificationPreviewPlate
                cert={cert}
                onInspectImage={(c) =>
                  setLightbox({
                    url: c.previewImage!,
                    title: c.title,
                    subtitle: `${c.issuer} · ${c.period}`,
                  })
                }
              />

              <div className="space-y-1">
                <p className="font-mono text-[10px] text-[var(--text-muted)]">
                  {cert.issuer} · {cert.period}
                </p>
                <h2 className="font-display text-sm font-medium text-[var(--text-primary)]">
                  {cert.title}
                </h2>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5 text-xs">
              <span className="font-mono text-[10px] text-[var(--accent-award)]">
                {cert.scoreOrLevel || cert.duration}
              </span>
              {cert.pdfUrl ? (
                <a
                  href={cert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 font-medium text-[var(--accent-link)]"
                >
                  <span>Open PDF</span>
                  <Icons.ArrowUpRight size={11} />
                </a>
              ) : cert.previewImage ? (
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      url: cert.previewImage!,
                      title: cert.title,
                      subtitle: `${cert.issuer} · ${cert.period}`,
                    })
                  }
                  className="inline-flex min-h-[40px] items-center gap-1 font-medium text-[var(--accent-link)]"
                >
                  <span>Inspect</span>
                </button>
              ) : null}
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
