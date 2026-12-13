"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import { CONTACT_FAQS, useContactForm } from "@/lib/useContactForm";
import { Icons } from "@/components/shared/BrandIcons";

export function ContactMobile() {
  const { bundle } = useAppRuntime();
  const form = useContactForm();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="mobile-container space-y-6 pt-5">
      <header className="space-y-1.5">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
          Direct Channels
        </p>
        <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          Get in Touch
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          Send an enquiry directly to Cloud Firestore or connect immediately on WhatsApp.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={`mailto:${bundle.profile.emailPrimary}`}
          className="mobile-touch-target flex items-center justify-center gap-1.5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--text-primary)]"
        >
          <Icons.EnvelopeSimple size={16} className="text-[var(--accent-primary)]" />
          <span>Email Me</span>
        </a>
        <a
          href="https://wa.me/918754263278?text=Hi%20Ezhilarasan%2C%20reaching%20out%20via%20ezhil.tech."
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-touch-target flex items-center justify-center gap-1.5 rounded-2xl border border-emerald-500/40 bg-emerald-500/12 px-3 text-xs font-semibold text-emerald-300"
        >
          <Icons.WhatsappLogo size={16} weight="fill" />
          <span>WhatsApp</span>
        </a>
      </div>

      <div className="bezel-outer">
        <form onSubmit={form.handleSubmit} className="bezel-inner space-y-4 p-4" noValidate>
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="website-mobile">Website</label>
            <input
              id="website-mobile"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(e) => form.setWebsite(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="mc-name" className="block text-xs font-semibold text-[var(--text-primary)]">
              Name *
            </label>
            <input
              id="mc-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => form.setName(e.target.value)}
              placeholder="Your full name"
              className="mobile-touch-target w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-recessed)] px-3.5 text-sm text-[var(--text-primary)]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="mc-email" className="block text-xs font-semibold text-[var(--text-primary)]">
              Email *
            </label>
            <input
              id="mc-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => form.setEmail(e.target.value)}
              placeholder="name@company.com"
              className="mobile-touch-target w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-recessed)] px-3.5 text-sm text-[var(--text-primary)]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="mc-subject" className="block text-xs font-semibold text-[var(--text-primary)]">
              Subject *
            </label>
            <input
              id="mc-subject"
              type="text"
              required
              value={form.subject}
              onChange={(e) => form.setSubject(e.target.value)}
              placeholder="Internship / Freelance / Enquiry"
              className="mobile-touch-target w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-recessed)] px-3.5 text-sm text-[var(--text-primary)]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="mc-message" className="block text-xs font-semibold text-[var(--text-primary)]">
              Message *
            </label>
            <textarea
              id="mc-message"
              required
              rows={4}
              value={form.message}
              onChange={(e) => form.setMessage(e.target.value)}
              placeholder="How can we collaborate?"
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-recessed)] p-3.5 text-sm text-[var(--text-primary)]"
            />
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-3">
            <input
              id="mc-dpdp"
              type="checkbox"
              checked={form.dpdpConsent}
              onChange={(e) => form.setDpdpConsent(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#2563eb]"
            />
            <label htmlFor="mc-dpdp" className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
              I consent to enquiry storage under the{" "}
              <Link href="/privacy" className="underline text-[var(--accent-secondary)]">
                India DPDP Policy
              </Link>
              .
            </label>
          </div>

          {form.errorMsg && (
            <div
              role="alert"
              className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-300"
            >
              {form.errorMsg}
            </div>
          )}

          {form.successData && (
            <div
              role="status"
              className="space-y-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-200"
            >
              <p className="font-semibold">{form.successData.message}</p>
              {form.successData.whatsappUrl && (
                <a
                  href={form.successData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-touch-target inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 text-xs font-semibold text-white"
                >
                  <Icons.WhatsappLogo size={15} weight="fill" />
                  <span>Open WhatsApp Handoff</span>
                </a>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={form.submitting}
            className="mobile-touch-target flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-btn)] px-5 text-xs font-semibold text-[var(--accent-btn-text)] disabled:opacity-60"
          >
            <Icons.PaperPlaneTilt size={15} />
            <span>{form.submitting ? "Sending..." : "Submit Enquiry"}</span>
          </button>
        </form>
      </div>

      <div className="space-y-2">
        <h2 className="font-display text-base font-bold text-[var(--text-primary)]">Quick FAQ</h2>
        {CONTACT_FAQS.map((faq, idx) => (
          <div
            key={faq.q}
            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
          >
            <button
              type="button"
              aria-expanded={openFaq === idx}
              onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              className="mobile-touch-target flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-semibold text-[var(--text-primary)]"
            >
              <span>{faq.q}</span>
              <Icons.CaretDown
                size={14}
                className={`shrink-0 transition-transform ${openFaq === idx ? "rotate-180" : ""}`}
              />
            </button>
            {openFaq === idx && (
              <p className="border-t border-[var(--border-hairline)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                {faq.a}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
