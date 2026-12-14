"use client";

import React, { useMemo, useState } from "react";
import { useAppRuntime } from "@/lib/viewport";
import { getCuratedHomepageCertifications } from "@/lib/portfolio-curation";
import { Icons } from "@/components/shared/BrandIcons";
import { CertificationPreviewPlate } from "@/components/shared/CertificationVisual";
import { LightboxModal, PageSettle, Reveal } from "@/components/shared/MotionPrimitives";
import type { CertificationGroup } from "@/types/portfolio";

const CERT_GROUPS: Array<{ id: "all" | CertificationGroup; label: string }> = [
  { id: "all", label: "All Credentials" },
  { id: "nptel-swayam", label: "NPTEL & SWAYAM" },
  { id: "cloud-ai", label: "Cloud & Applied AI" },
  { id: "dev-dsa", label: "Dev, SQL & DSA" },
  { id: "enterprise-automation", label: "Enterprise & Process" },
  { id: "workshop", label: "Workshops" },
  { id: "membership", label: "Memberships & Quizzes" },
];

export function CertificationsDesktop() {
  const { bundle } = useAppRuntime();
  const [group, setGroup] = useState<"all" | CertificationGroup>("all");
  const [query, setQuery] = useState("");
  const [lightbox, setLightbox] = useState<{
    url: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  const standoutThree = useMemo(
    () => getCuratedHomepageCertifications(bundle.certifications).slice(0, 3),
    [bundle.certifications]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bundle.certifications.filter((c) => {
      if (group !== "all" && c.group !== group) return false;
      if (!q) return true;
      return `${c.title} ${c.issuer} ${c.period} ${c.scoreOrLevel || ""}`.toLowerCase().includes(q);
    });
  }, [bundle.certifications, group, query]);

  return (
    <PageSettle className="desktop-container py-12 space-y-12">
      <header className="space-y-2.5 border-b border-[var(--border-hairline)] pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-link)]">
          Verified Registry · {bundle.certifications.length} Credentials
        </p>
        <h1 className="font-display text-4xl font-medium tracking-tight text-[var(--text-primary)]">
          Certifications &amp; Proctored Evaluations
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
          Proctored NPTEL &amp; SWAYAM courses, verified developer assessments, enterprise process
          credentials, and technical workshop records with original scan previews and PDFs.
        </p>
      </header>

      {/* Top 3 Proctored Highlights */}
      <section className="space-y-5">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
          Distinctive Highlights
        </p>
        <div className="grid grid-cols-3 gap-6">
          {standoutThree.map((cert) => (
            <article key={cert.id} className="atelier-panel flex flex-col justify-between p-4">
              <div className="space-y-3">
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
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    {cert.issuer} · {cert.period}
                  </p>
                  <h2 className="font-display text-base font-medium text-[var(--text-primary)]">
                    {cert.title}
                  </h2>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5 text-xs">
                <span className="font-mono text-[11px] text-[var(--accent-award)]">
                  {cert.scoreOrLevel || cert.duration}
                </span>
                {cert.pdfUrl ? (
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--accent-link)] hover:underline"
                  >
                    Open PDF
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
                    className="font-medium text-[var(--accent-link)] hover:underline"
                  >
                    Inspect
                  </button>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Filter & Complete Credential Registry */}
      <section className="space-y-6 border-t border-[var(--border-hairline)] pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {CERT_GROUPS.map((g) => {
              const active = group === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGroup(g.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-[var(--accent-primary)] bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-72">
            <Icons.MagnifyingGlass
              size={15}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, issuer, score..."
              aria-label="Search certifications"
              className="h-10 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] pr-3 pl-9 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {filtered.map((cert, idx) => (
            <Reveal key={cert.id} delay={Math.min((idx % 9) * 0.025, 0.2)}>
              <article className="atelier-panel flex h-full flex-col justify-between p-4">
                <div className="space-y-3">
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
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                      <span>{cert.issuer}</span>
                      <span className="tabular-nums">{cert.period}</span>
                    </div>
                    <h3 className="font-display text-sm font-medium text-[var(--text-primary)]">
                      {cert.title}
                    </h3>
                    <p className="line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {cert.justification}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5 text-xs">
                  <span className="font-mono text-[11px] text-[var(--accent-award)]">
                    {cert.scoreOrLevel || cert.duration}
                  </span>
                  <div className="flex items-center gap-3">
                    {cert.previewImage && (
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            url: cert.previewImage!,
                            title: cert.title,
                            subtitle: `${cert.issuer} · ${cert.period}`,
                          })
                        }
                        className="font-medium text-[var(--accent-link)] hover:underline"
                      >
                        Preview
                      </button>
                    )}
                    {cert.pdfUrl && (
                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[var(--accent-link)] hover:underline"
                      >
                        <span>PDF</span>
                        <Icons.ArrowUpRight size={11} />
                      </a>
                    )}
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <span>Verify</span>
                        <Icons.ArrowUpRight size={11} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <LightboxModal
        imageUrl={lightbox?.url ?? null}
        title={lightbox?.title}
        subtitle={lightbox?.subtitle}
        onClose={() => setLightbox(null)}
      />
    </PageSettle>
  );
}
