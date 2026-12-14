"use client";

import React from "react";
import Link from "next/link";
import { LEGAL_DOCUMENTS, LegalDocKind } from "@/lib/legal-docs";
import { useAppRuntime } from "@/lib/viewport";
import { Icons } from "@/components/shared/BrandIcons";

export function LegalDesktop({ kind }: { kind: LegalDocKind }) {
  const doc = LEGAL_DOCUMENTS[kind];
  const { resetCookieConsent, cookieConsent } = useAppRuntime();

  return (
    <div className="desktop-container arch-enter py-12">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="space-y-2.5 border-b border-[var(--border-hairline)] pb-6">
          <p className="font-mono text-xs font-medium text-[var(--text-muted)]">
            {doc.eyebrow}
          </p>
          <h1 className="font-display text-4xl font-medium text-[var(--text-primary)]">
            {doc.title}
          </h1>
          <p className="font-mono text-xs text-[var(--text-muted)]">
            Effective date: {doc.effectiveDate}
          </p>
        </header>

        <div className="arch-card space-y-6 p-8">
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">{doc.intro}</p>

          <div className="space-y-5 border-t border-[var(--border-hairline)] pt-6">
            {doc.sections.map((sec) => (
              <section key={sec.heading} className="space-y-1.5">
                <h2 className="font-display text-lg font-medium text-[var(--text-primary)]">
                  {sec.heading}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>

          {kind === "cookies" && (
            <div className="arch-subtle flex items-center justify-between p-4">
              <div>
                <p className="font-mono text-xs text-[var(--text-muted)]">Current preference</p>
                <p className="font-display text-sm font-medium capitalize text-[var(--text-primary)]">
                  {cookieConsent}
                </p>
              </div>
              <button
                type="button"
                onClick={resetCookieConsent}
                className="rounded-lg bg-[var(--accent-btn)] px-4 py-2 text-xs font-medium text-[var(--accent-btn-text)] transition-colors duration-150 hover:bg-[var(--accent-btn-hover)]"
              >
                Re-open consent prompt
              </button>
            </div>
          )}

          <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--text-muted)]">
            <span>Grievance Officer: Ezhilarasan M · rcbezhil18@gmail.com</span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 font-medium text-[var(--accent-link)] hover:underline"
            >
              <span>Contact officer</span>
              <Icons.ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
