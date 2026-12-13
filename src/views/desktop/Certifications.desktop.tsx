"use client";

import React, { useMemo, useState } from "react";
import { useAppRuntime } from "@/lib/viewport";
import type { CertificationGroup, CertificationItem } from "@/types/portfolio";
import { Icons } from "@/components/shared/BrandIcons";

const CERT_GROUPS: Array<{ id: "all" | CertificationGroup; label: string }> = [
  { id: "all", label: "All Credentials" },
  { id: "nptel-swayam", label: "NPTEL / SWAYAM" },
  { id: "cloud-ai", label: "Cloud & GenAI" },
  { id: "dev-dsa", label: "Dev, Java & DSA" },
  { id: "enterprise-automation", label: "UiPath & Automation" },
  { id: "workshop", label: "Workshops & Security" },
  { id: "membership", label: "IEEE Membership" },
];

export function CertificationsDesktop() {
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
    <div className="desktop-container py-14 space-y-10">
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--border-hairline)] pb-8">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            Verified Credentials Ledger · {bundle.certifications.length} Certificates
          </p>
          <h1 className="font-display text-4xl font-bold text-[var(--text-primary)]">
            Certifications, NPTEL Elite Courses &amp; Technical Licenses
          </h1>
          <p className="text-base text-[var(--text-secondary)]">
            Scanned credential certificates and official issuer documents spanning cloud, AI, cybersecurity, automation, and core CS.
          </p>
        </div>

        <div className="relative w-80">
          <Icons.MagnifyingGlass
            size={16}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, issuer, or score..."
            aria-label="Search certifications"
            className="w-full rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>
      </header>

      {/* Group Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Certificate category tabs">
        {CERT_GROUPS.map((tab) => {
          const count =
            tab.id === "all"
              ? bundle.certifications.length
              : bundle.certifications.filter((c) => c.group === tab.id).length;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={group === tab.id}
              onClick={() => setGroup(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                group === tab.id
                  ? "bg-[var(--accent-btn)] text-[var(--accent-btn-text)]"
                  : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-soft-border)]"
              }`}
            >
              {tab.label} <span className="ml-1 font-mono tabular-nums">({count})</span>
            </button>
          );
        })}
      </div>

      {/* 3-Column Credentials Grid */}
      <div className="grid grid-cols-3 gap-5">
        {filtered.map((cert) => (
          <article key={cert.id} className="bezel-outer">
            <div className="bezel-inner flex flex-col justify-between p-5">
              <div>
                {cert.previewImage ? (
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    aria-label={`Inspect scan for ${cert.title}`}
                    className="mb-4 block w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)]"
                  >
                    <img
                      src={cert.previewImage}
                      alt={`${cert.title} certificate scan`}
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </button>
                ) : (
                  <div className="mb-4 flex aspect-[16/10] items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-4 text-center">
                    <div className="space-y-1.5">
                      <Icons.Certificate size={28} className="mx-auto text-[var(--accent-primary)]" />
                      <p className="font-mono text-xs text-[var(--text-secondary)]">{cert.issuer}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-[var(--accent-secondary)] tabular-nums">
                    #{String(cert.sNo).padStart(2, "0")} · {cert.issuer}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {cert.period}
                  </span>
                </div>

                <h2 className="mt-1.5 font-display text-base font-bold leading-snug text-[var(--text-primary)]">
                  {cert.title}
                </h2>

                {cert.scoreOrLevel && (
                  <span className="mt-2 inline-block rounded-full border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--status-live-text)]">
                    {cert.scoreOrLevel}
                  </span>
                )}

                <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {cert.justification}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3">
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  Duration: {cert.duration}
                </span>

                <div className="flex items-center gap-2">
                  {cert.previewImage && (
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="rounded-full border border-[var(--border-strong)] px-3 py-1 text-[11px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                    >
                      Inspect
                    </button>
                  )}
                  {cert.pdfUrl && (
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft-bg)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-secondary)] hover:bg-[var(--accent-btn)] hover:text-white"
                    >
                      <span>PDF</span>
                      <Icons.ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {previewCert?.previewImage && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate preview: ${previewCert.title}`}
          onClick={() => setPreviewCert(null)}
        >
          <div className="relative max-w-4xl space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5">
              <div className="min-w-0 pr-4">
                <p className="truncate font-display text-sm font-bold text-[var(--text-primary)]">
                  {previewCert.title}
                </p>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  {previewCert.issuer} · {previewCert.period}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-primary)]"
              >
                <Icons.X size={16} />
              </button>
            </div>
            <img
              src={previewCert.previewImage}
              alt={`${previewCert.title} certificate full view`}
              className="max-h-[78vh] w-auto mx-auto rounded-2xl border border-[var(--border-strong)]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
