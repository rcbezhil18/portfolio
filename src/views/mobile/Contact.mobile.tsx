"use client";

import React, { useState } from "react";
import { useAppRuntime } from "@/lib/viewport";
import { CONTACT_FAQS } from "@/lib/useContactForm";
import { ContactInquiryForm } from "@/components/shared/ContactInquiryForm";
import { Icons } from "@/components/shared/BrandIcons";

export function ContactMobile() {
  const { bundle } = useAppRuntime();
  const { profile } = bundle;
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="mobile-container arch-enter space-y-6 pt-5">
      <header className="space-y-1.5 border-b border-[var(--border-hairline)] pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-link)]">
          Direct Inquiry · {profile.location}
        </p>
        <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
          Contact
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          Validated contact routing via Firestore, Web3Forms, and instant WhatsApp handoff.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-2.5">
        <a
          href="https://wa.me/918754263278"
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-touch-target inline-flex items-center justify-center gap-2 rounded-lg bg-[#15803D] px-3 text-xs font-medium text-white"
        >
          <Icons.WhatsappLogo size={16} />
          <span>WhatsApp</span>
        </a>
        <a
          href={`mailto:${profile.emailPrimary}`}
          className="mobile-touch-target inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-primary)]"
        >
          <Icons.EnvelopeSimple size={16} />
          <span>Email</span>
        </a>
      </div>

      <div className="atelier-panel p-4 sm:p-6">
        <ContactInquiryForm compact />
      </div>

      <section className="space-y-2.5 pb-4">
        <h2 className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
          Frequently Asked
        </h2>
        {CONTACT_FAQS.map((item, idx) => {
          const open = openFaq === idx;
          return (
            <div
              key={item.q}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]"
            >
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenFaq(open ? null : idx)}
                className="flex min-h-[48px] w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-medium text-[var(--text-primary)]"
              >
                <span>{item.q}</span>
                <Icons.CaretDown
                  size={14}
                  className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
                />
              </button>
              {open && (
                <p className="border-t border-[var(--border-hairline)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
