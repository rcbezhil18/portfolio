"use client";

import React from "react";
import Link from "next/link";
import { LEGAL_DOCUMENTS, LegalDocKind } from "@/lib/legal-docs";
import { useAppRuntime } from "@/lib/viewport";

export function LegalMobile({ kind }: { kind: LegalDocKind }) {
  const doc = LEGAL_DOCUMENTS[kind];
  const { resetCookieConsent, cookieConsent } = useAppRuntime();

  return (
    <div className="mobile-container space-y-5 pt-5">
      <header className="space-y-1.5 border-b border-[var(--border-hairline)] pb-4">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
          {doc.eyebrow}
        </p>
        <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          {doc.title}
        </h1>
        <p className="font-mono text-[11px] text-[var(--text-muted)]">
          Updated {doc.effectiveDate}
        </p>
      </header>

      <div className="bezel-outer">
        <div className="bezel-inner space-y-5 p-4">
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{doc.intro}</p>

          {doc.sections.map((sec) => (
            <section key={sec.heading} className="space-y-1">
              <h2 className="font-display text-sm font-bold text-[var(--text-primary)]">
                {sec.heading}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{sec.body}</p>
            </section>
          ))}

          {kind === "cookies" && (
            <div className="space-y-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-3.5">
              <p className="font-mono text-xs text-[var(--text-secondary)]">
                State: <strong className="uppercase text-[var(--text-primary)]">{cookieConsent}</strong>
              </p>
              <button
                type="button"
                onClick={resetCookieConsent}
                className="mobile-touch-target w-full rounded-full bg-[var(--accent-btn)] px-4 text-xs font-semibold text-[var(--accent-btn-text)]"
              >
                Reset Consent Choice
              </button>
            </div>
          )}

          <div className="border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--text-muted)]">
            <Link href="/contact" className="font-semibold text-[var(--accent-secondary)] underline">
              Email Data Request &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
