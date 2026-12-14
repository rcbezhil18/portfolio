"use client";

import React from "react";
import Link from "next/link";
import { LEGAL_DOCUMENTS, LegalDocKind } from "@/lib/legal-docs";
import { useAppRuntime } from "@/lib/viewport";
import { Icons } from "@/components/shared/BrandIcons";

export function LegalMobile({ kind }: { kind: LegalDocKind }) {
  const doc = LEGAL_DOCUMENTS[kind];
  const { resetCookieConsent, cookieConsent } = useAppRuntime();

  return (
    <div className="mobile-container arch-enter space-y-5 pt-5">
      <header className="space-y-1.5 border-b border-[var(--border-hairline)] pb-4">
        <p className="font-mono text-xs text-[var(--accent-link)]">{doc.eyebrow}</p>
        <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
          {doc.title}
        </h1>
        <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
          Updated {doc.effectiveDate}
        </p>
      </header>

      <article className="arch-card space-y-5 p-4 sm:p-6">
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{doc.intro}</p>

        <div className="space-y-4 border-t border-[var(--border-hairline)] pt-4">
          {doc.sections.map((sec) => (
            <section key={sec.heading} className="space-y-1">
              <h2 className="font-display text-sm font-medium text-[var(--text-primary)]">
                {sec.heading}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{sec.body}</p>
            </section>
          ))}
        </div>

        {kind === "cookies" && (
          <div className="arch-subtle space-y-2.5 p-3.5">
            <p className="font-mono text-xs text-[var(--text-secondary)]">
              Current preference:{" "}
              <strong className="font-medium text-[var(--text-primary)]">{cookieConsent}</strong>
            </p>
            <button
              type="button"
              onClick={resetCookieConsent}
              className="mobile-touch-target w-full rounded-lg bg-[var(--accent-btn)] px-4 text-xs font-medium text-[var(--accent-btn-text)] transition-colors duration-150 hover:bg-[var(--accent-btn-hover)]"
            >
              Reset consent choice
            </button>
          </div>
        )}

        <div className="border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--text-muted)]">
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[var(--accent-link)] underline"
          >
            <span>Email data request</span>
            <Icons.ArrowRight size={14} />
          </Link>
        </div>
      </article>
    </div>
  );
}
