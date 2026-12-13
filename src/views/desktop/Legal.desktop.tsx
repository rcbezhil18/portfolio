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
    <div className="desktop-container py-14">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="space-y-3 border-b border-[var(--border-hairline)] pb-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            {doc.eyebrow}
          </p>
          <h1 className="font-display text-4xl font-bold text-[var(--text-primary)]">
            {doc.title}
          </h1>
          <p className="font-mono text-xs text-[var(--text-muted)]">
            Effective Date: {doc.effectiveDate}
          </p>
        </header>

        <div className="bezel-outer">
          <div className="bezel-inner space-y-6 p-8">
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">{doc.intro}</p>

            <div className="space-y-5 border-t border-[var(--border-hairline)] pt-6">
              {doc.sections.map((sec) => (
                <section key={sec.heading} className="space-y-1.5">
                  <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {sec.heading}
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {sec.body}
                  </p>
                </section>
              ))}
            </div>

            {kind === "cookies" && (
              <div className="flex items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-4">
                <div>
                  <p className="font-mono text-xs text-[var(--text-muted)]">Current Preference</p>
                  <p className="font-display text-sm font-bold text-[var(--text-primary)] uppercase">
                    {cookieConsent}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetCookieConsent}
                  className="rounded-full bg-[var(--accent-btn)] px-5 py-2 text-xs font-semibold text-[var(--accent-btn-text)] hover:bg-[var(--accent-btn-hover)]"
                >
                  Re-open Consent Prompt
                </button>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--text-muted)]">
              <span>Grievance Officer: Ezhilarasan M · rcbezhil18@gmail.com</span>
              <Link href="/contact" className="inline-flex items-center gap-1 font-semibold text-[var(--accent-secondary)] hover:underline">
                <span>Contact Officer</span>
                <Icons.ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
