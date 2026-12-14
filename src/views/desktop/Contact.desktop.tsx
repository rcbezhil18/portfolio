"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import { CONTACT_FAQS, useContactForm } from "@/lib/useContactForm";
import { ActionButton, Icons } from "@/components/shared/BrandIcons";

const INPUT_CLASS =
  "w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none";

export function ContactDesktop() {
  const { bundle } = useAppRuntime();
  const form = useContactForm();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(bundle.profile.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="desktop-container arch-enter py-12 space-y-12">
      <header className="max-w-3xl space-y-2.5 border-b border-[var(--border-hairline)] pb-8">
        <p className="font-mono text-xs font-medium text-[var(--text-muted)]">
          Direct communication channels
        </p>
        <h1 className="font-display text-4xl font-medium text-[var(--text-primary)]">
          Start a conversation, interview, or build
        </h1>
        <p className="text-base text-[var(--text-secondary)]">
          Messages validate via Zod, log to Cloud Firestore, dispatch via Web3Forms, and provide a direct WhatsApp handoff.
        </p>
      </header>

      <div className="grid grid-cols-12 gap-8">
        {/* Left: Validated DPDP Contact Form */}
        <div className="col-span-7">
          <form onSubmit={form.handleSubmit} className="arch-card space-y-5 p-7" noValidate>
            {/* Honeypot anti-spam trap */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="website-desktop">Website</label>
              <input
                id="website-desktop"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => form.setWebsite(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="c-name" className="block text-xs font-medium text-[var(--text-primary)]">
                  Full name *
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => form.setName(e.target.value)}
                  placeholder="Priya Nair / Tech Lead"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="c-email" className="block text-xs font-medium text-[var(--text-primary)]">
                  Work or personal email *
                </label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => form.setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="c-phone" className="block text-xs font-medium text-[var(--text-primary)]">
                  Phone or WhatsApp (optional)
                </label>
                <input
                  id="c-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => form.setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="c-method" className="block text-xs font-medium text-[var(--text-primary)]">
                  Preferred reply channel
                </label>
                <select
                  id="c-method"
                  value={form.preferredMethod}
                  onChange={(e) =>
                    form.setPreferredMethod(e.target.value as "email" | "whatsapp" | "phone")
                  }
                  className={INPUT_CLASS}
                >
                  <option value="email">Email reply</option>
                  <option value="whatsapp">WhatsApp chat</option>
                  <option value="phone">Phone call</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="c-subject" className="block text-xs font-medium text-[var(--text-primary)]">
                Subject *
              </label>
              <input
                id="c-subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) => form.setSubject(e.target.value)}
                placeholder="SWE Internship / Production Website / Collaboration"
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="c-message" className="block text-xs font-medium text-[var(--text-primary)]">
                Message *
              </label>
              <textarea
                id="c-message"
                required
                rows={4}
                value={form.message}
                onChange={(e) => form.setMessage(e.target.value)}
                placeholder="Share role details, project scope, timeline, or preferred interview slot"
                className={INPUT_CLASS}
              />
            </div>

            <div className="arch-subtle flex items-start gap-3 p-3.5">
              <input
                id="c-dpdp"
                type="checkbox"
                checked={form.dpdpConsent}
                onChange={(e) => form.setDpdpConsent(e.target.checked)}
                className="mt-1 h-4 w-4 rounded accent-[#2563EB]"
              />
              <label htmlFor="c-dpdp" className="text-xs leading-relaxed text-[var(--text-secondary)]">
                I explicitly consent to the processing of my submitted contact details solely to respond to my enquiry under the{" "}
                <Link href="/privacy" className="underline text-[var(--accent-link)]">
                  India DPDP Privacy Policy
                </Link>
                .
              </label>
            </div>

            {form.errorMsg && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-lg border border-red-600/25 bg-red-500/10 px-4 py-3 text-xs font-medium text-[var(--status-error-text)]"
              >
                <Icons.WarningCircle size={16} className="shrink-0" />
                <span>{form.errorMsg}</span>
              </div>
            )}

            {form.successData && (
              <div
                role="status"
                className="space-y-3 rounded-lg border border-[var(--status-live-border)] bg-[var(--status-live-bg)] p-4 text-xs text-[var(--status-live-text)]"
              >
                <p className="font-medium">{form.successData.message}</p>
                {form.successData.whatsappUrl && (
                  <a
                    href={form.successData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#166534] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#14532d]"
                  >
                    <Icons.WhatsappLogo size={15} />
                    <span>Continue pre-filled on WhatsApp</span>
                  </a>
                )}
              </div>
            )}

            <button type="submit" disabled={form.submitting} className="inline-block disabled:opacity-60">
              <ActionButton variant="accent" icon={<Icons.PaperPlaneTilt size={15} />}>
                {form.submitting ? "Sending..." : "Submit enquiry"}
              </ActionButton>
            </button>
          </form>
        </div>

        {/* Right: Direct Details + FAQ Accordion */}
        <div className="col-span-5 space-y-6">
          <div className="arch-card space-y-4 p-6">
            <h2 className="font-display text-lg font-medium text-[var(--text-primary)]">
              Direct contact info
            </h2>

            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${bundle.profile.emailPrimary}`}
                className="arch-subtle flex items-center justify-between p-3.5 transition-colors duration-150 hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center gap-3">
                  <Icons.EnvelopeSimple size={18} className="text-[var(--accent-link)]" />
                  <div>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">Primary email</p>
                    <p className="font-medium text-[var(--text-primary)]">
                      {bundle.profile.emailPrimary}
                    </p>
                  </div>
                </div>
                <Icons.ArrowUpRight size={15} className="text-[var(--text-muted)]" />
              </a>

              <div className="arch-subtle flex items-center justify-between p-3.5">
                <div className="flex items-center gap-3">
                  <Icons.WhatsappLogo size={18} className="text-[var(--status-live-text)]" />
                  <div>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">Mobile &amp; WhatsApp</p>
                    <p className="font-mono text-sm font-medium tabular-nums text-[var(--text-primary)]">
                      {bundle.profile.phone}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyPhone}
                  aria-label="Copy mobile number"
                  className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
                >
                  {copiedPhone ? "Copied" : "Copy"}
                </button>
              </div>

              <a
                href="https://wa.me/918754263278?text=Hi%20Ezhilarasan%2C%20I%20visited%20ezhil.tech%20and%20would%20like%20to%20connect."
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-4 py-2 text-xs font-medium text-[var(--status-live-text)] transition-colors duration-150 hover:border-[var(--status-live-text)]"
              >
                <Icons.WhatsappLogo size={16} />
                <span>Open instant WhatsApp chat</span>
              </a>
            </div>
          </div>

          <div className="arch-card space-y-3 p-6">
            <h2 className="font-display text-lg font-medium text-[var(--text-primary)]">
              Frequently asked questions
            </h2>
            <div className="space-y-2">
              {CONTACT_FAQS.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={faq.q} className="arch-subtle">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-medium text-[var(--text-primary)]"
                    >
                      <span>{faq.q}</span>
                      <Icons.CaretDown
                        size={14}
                        className={`shrink-0 text-[var(--text-muted)] transition-transform duration-150 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {open && (
                      <p className="border-t border-[var(--border-hairline)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
