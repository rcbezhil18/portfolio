"use client";

import React, { useMemo, useState } from "react";
import { useAppRuntime } from "@/lib/viewport";
import type { CertificationGroup } from "@/types/portfolio";
import { Icons } from "@/components/shared/BrandIcons";

const CERT_GROUPS: Array<{ id: "all" | CertificationGroup; label: string }> = [
  { id: "all", label: "All" },
  { id: "nptel-swayam", label: "NPTEL" },
  { id: "cloud-ai", label: "Cloud & AI" },
  { id: "dev-dsa", label: "Dev & DSA" },
  { id: "enterprise-automation", label: "UiPath" },
  { id: "workshop", label: "Workshops" },
  { id: "membership", label: "IEEE" },
];

export function CertificationsMobile() {
  const { bundle } = useAppRuntime();
  const [group, setGroup] = useState<"all" | CertificationGroup>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bundle.certifications.filter((cert) => {
      const matchGroup = group === "all" || cert.group === group;
      if (!matchGroup) return false;
      if (!q) return true;
      return (
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q)
      );
    });
  }, [bundle.certifications, group, query]);

  return (
    <div className="mobile-container space-y-5 pt-5">
      <header className="space-y-1.5">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
          {bundle.certifications.length} Verified Records
        </p>
        <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          Certifications &amp; Licenses
        </h1>
      </header>

      <div className="relative">
        <Icons.MagnifyingGlass
          size={16}
          className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--text-muted)]"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search issuer or course..."
          aria-label="Search certifications"
          className="mobile-touch-target w-full rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
        />
      </div>

      <div className="mobile-scroll-strip pb-1">
        {CERT_GROUPS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setGroup(tab.id)}
            className={`mobile-scroll-card mobile-touch-target inline-flex items-center rounded-full px-4 text-xs font-semibold ${
              group === tab.id
                ? "bg-[var(--accent-btn)] text-[var(--accent-btn-text)]"
                : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {filtered.map((cert) => (
          <article key={cert.id} className="bezel-outer">
            <div className="bezel-inner space-y-3 p-4">
              {cert.previewImage && (
                <img
                  src={cert.previewImage}
                  alt={`${cert.title} certificate`}
                  decoding="async"
                  className="aspect-[16/10] w-full rounded-xl border border-[var(--border-hairline)] object-cover object-top"
                />
              )}

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                    #{String(cert.sNo).padStart(2, "0")} · {cert.issuer}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    {cert.period}
                  </span>
                </div>
                <h2 className="mt-1 font-display text-sm font-bold text-[var(--text-primary)]">
                  {cert.title}
                </h2>
                {cert.scoreOrLevel && (
                  <span className="mt-1.5 inline-block rounded-full bg-[var(--status-live-bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--status-live-text)]">
                    {cert.scoreOrLevel}
                  </span>
                )}
              </div>

              {cert.pdfUrl && (
                <a
                  href={cert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-touch-target flex items-center justify-center gap-1.5 rounded-full bg-[var(--accent-soft-bg)] px-3 text-xs font-semibold text-[var(--accent-secondary)]"
                >
                  <span>Open Official PDF</span>
                  <Icons.ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
