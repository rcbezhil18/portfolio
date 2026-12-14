"use client";

import React from "react";
import { Icons } from "@/components/shared/BrandIcons";
import type { CertificationItem } from "@/types/portfolio";

export function CertificationPreviewPlate({
  cert,
  onInspectImage,
}: {
  cert: CertificationItem;
  onInspectImage: (cert: CertificationItem) => void;
}) {
  if (cert.previewImage) {
    return (
      <button
        type="button"
        onClick={() => onInspectImage(cert)}
        className="group block w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
        aria-label={`Inspect ${cert.title} certificate scan`}
      >
        <img
          src={cert.previewImage}
          alt={`${cert.title} certificate`}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </button>
    );
  }

  return (
    <a
      href={cert.pdfUrl || cert.credentialUrl || "/certifications"}
      target={cert.pdfUrl || cert.credentialUrl ? "_blank" : undefined}
      rel={cert.pdfUrl || cert.credentialUrl ? "noopener noreferrer" : undefined}
      className="group relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 text-left transition-colors hover:border-[var(--accent-primary)]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-link)]">
          <Icons.Certificate size={15} />
          <span>Verified PDF</span>
        </span>
        <span className="font-mono text-[10px] tabular-nums text-[var(--text-muted)]">
          #{String(cert.sNo).padStart(2, "0")}
        </span>
      </div>

      <div className="space-y-1 border-y border-[var(--border-hairline)] py-2.5">
        <p className="line-clamp-2 font-display text-sm leading-snug font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-link)]">
          {cert.title}
        </p>
        <p className="truncate font-mono text-[11px] text-[var(--text-secondary)]">
          {cert.issuer}
        </p>
      </div>

      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
        <span className="truncate text-[var(--accent-award)]">
          {cert.scoreOrLevel || cert.duration}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 text-[var(--text-muted)] group-hover:text-[var(--text-primary)]">
          <span>Document</span>
          <Icons.ArrowUpRight size={11} />
        </span>
      </div>
    </a>
  );
}
