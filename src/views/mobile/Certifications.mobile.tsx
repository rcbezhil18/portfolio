"use client";

import React, { useMemo, useState } from "react";
import { useAppRuntime } from "@/lib/viewport";
import type { CertificationGroup, CertificationItem } from "@/types/portfolio";
import { Icons } from "@/components/shared/BrandIcons";

const CERT_GROUPS: Array<{ id: "all" | CertificationGroup; label: string }> = [
  { id: "all", label: "All" },
  { id: "nptel-swayam", label: "NPTEL" },
  { id: "cloud-ai", label: "Cloud & AI" },
  { id: "dev-dsa", label: "Dev & DSA" },
  { id: "enterprise-automation", label: "UiPath & Celonis" },
  { id: "workshop", label: "Workshops" },
  { id: "membership", label: "IEEE" },
];

export function CertificationsMobile() {
  const { bundle } = useAppRuntime();
  const [group, setGroup] = useState<"all" | CertificationGroup>("all");
  const [query, setQuery] = useState("");
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bundle.certifications.filter((cert) => {
      const matchGroup = group === "all" || cert.group === group;
      if (!matchGroup) return false;
      if (!q) return true;
      return (
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        (cert.scoreOrLevel ?? "").toLowerCase().includes(q)
      );
    });
  }, [bundle.certifications, group, query]);

  return (
    <div className="mobile-container arch-enter space-y-5 pt-5">
      <header className="space-y-1.5 border-b border-[var(--border-hairline)] pb-4">
        <p className="font-mono text-xs tabular-nums text-[var(--accent-link)]">
          {bundle.certifications.length} verified records
        </p>
        <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
          Certifications and licenses
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          Scanned credentials and issuer certificates across cloud, AI, security, and core CS.
        </p>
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
          placeholder="Search issuer or course"
          aria-label="Search certifications"
          className="mobile-touch-target w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] pr-10 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="mobile-touch-target absolute top-0 right-0 inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <Icons.X size={16} />
          </button>
        )}
      </div>

      <div
        className="mobile-scroll-strip pb-1"
        role="tablist"
        aria-label="Certificate category filter"
      >
        {CERT_GROUPS.map((tab) => {
          const active = group === tab.id;
          const count =
            tab.id === "all"
              ? bundle.certifications.length
              : bundle.certifications.filter((c) => c.group === tab.id).length;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setGroup(tab.id)}
              className={`mobile-scroll-card inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-medium transition-colors duration-150 ${
                active
                  ? "bg-[var(--accent-btn)] text-[var(--accent-btn-text)]"
                  : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span>{tab.label}</span>
              <span className="font-mono text-[11px] tabular-nums">({count})</span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="arch-card space-y-3 p-6 text-center">
          <p className="font-display text-base font-medium text-[var(--text-primary)]">
            No matching certifications found
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setGroup("all");
            }}
            className="mobile-touch-target inline-flex items-center justify-center rounded-lg bg-[var(--accent-btn)] px-4 text-xs font-medium text-[var(--accent-btn-text)]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {filtered.map((cert) => (
            <article key={cert.id} className="arch-card flex flex-col justify-between space-y-3 p-4">
              <div className="space-y-3">
                {cert.previewImage && (
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    aria-label={`Inspect scan for ${cert.title}`}
                    className="block w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
                  >
                    <img
                      src={cert.previewImage}
                      alt={`${cert.title} certificate`}
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </button>
                )}

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                    <span className="font-mono text-[11px] font-medium tabular-nums text-[var(--accent-link)]">
                      #{String(cert.sNo).padStart(2, "0")} · {cert.issuer}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                      {cert.period}
                    </span>
                  </div>

                  <h2 className="font-display text-sm font-medium leading-snug text-[var(--text-primary)]">
                    {cert.title}
                  </h2>

                  {cert.scoreOrLevel && (
                    <span className="inline-block rounded-[4px] border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--status-live-text)]">
                      {cert.scoreOrLevel}
                    </span>
                  )}

                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {cert.justification}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {cert.duration}
                </span>

                <div className="flex shrink-0 items-center gap-2">
                  {cert.previewImage && (
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="mobile-touch-target inline-flex items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
                    >
                      Inspect
                    </button>
                  )}

                  {cert.pdfUrl && (
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mobile-touch-target inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--text-muted)]"
                    >
                      <span>Open PDF</span>
                      <Icons.ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {previewCert?.previewImage && (
        <div
          className="no-print fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate preview: ${previewCert.title}`}
          onClick={() => setPreviewCert(null)}
        >
          <div className="relative w-full max-w-2xl space-y-2.5" onClick={(e) => e.stopPropagation()}>
            <div className="arch-card flex items-center justify-between gap-3 px-4 py-2.5">
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-medium text-[var(--text-primary)]">
                  {previewCert.title}
                </p>
                <p className="truncate font-mono text-xs text-[var(--text-muted)]">
                  {previewCert.issuer} · {previewCert.period}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="mobile-touch-target inline-flex shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-primary)]"
              >
                <Icons.X size={18} />
              </button>
            </div>
            <img
              src={previewCert.previewImage}
              alt={`${previewCert.title} certificate full view`}
              className="max-h-[74vh] w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-surface)] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
