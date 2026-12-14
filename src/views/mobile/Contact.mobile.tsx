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
    <div className="mobile-container arch-enter space-y-6 pt-5">
      <header className="space-y-1.5 border-b border-[var(--border-hairline)] pb-4">
        <p className="font-mono text-xs text-[var(--accent-link)]">Direct channels</p>
        <h1 className="font-display text-2xl font-medium text-[var(--text-primary)]">
          Get in touch
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          Send an enquiry directly to Cloud Firestore or connect immediately on WhatsApp.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={`mailto:${bundle.profile.emailPrimary}`}
          className="mobile-touch-target inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
        >
          <Icons.EnvelopeSimple size={16} className="text-[var(--accent-link)]" />
          <span>Email me</span>
        </a>
        <a
          href="https://wa.me/918754263278?text=Hi%20Ezhilarasan%2C%20reaching%20out%20via%20ezhil.tech."
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-touch-target inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-3 text-xs font-medium text-[var(--status-live-text)] transition-colors duration-150"
        >
          <Icons.WhatsappLogo size={16} />
          <span>WhatsApp</span>
        </a>
      </div>

      <form onSubmit={form.handleSubmit} className="arch-card space-y-4 p-4 sm:p-6" noValidate>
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="mc-name" className="block text-xs font-medium text-[var(--text-primary)]">
              Name *
            </label>
            <input
              id="mc-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => form.setName(e.target.value)}
              placeholder="Your full name"
              className="mobile-touch-target w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="mc-email" className="block text-xs font-medium text-[var(--text-primary)]">
              Email *
            </label>
            <input
              id="mc-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => form.setEmail(e.target.value)}
              placeholder="name@company.com"
              className="mobile-touch-target w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="mc-phone" className="block text-xs font-medium text-[var(--text-primary)]">
              Phone or WhatsApp (optional)
            </label>
            <input
              id="mc-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => form.setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="mobile-touch-target w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="mc-method" className="block text-xs font-medium text-[var(--text-primary)]">
              Preferred reply channel
            </label>
            <select
              id="mc-method"
              value={form.preferredMethod}
              onChange={(e) =>
                form.setPreferredMethod(e.target.value as "email" | "whatsapp" | "phone")
              }
              className="mobile-touch-target w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
            >
              <option value="email">Email reply</option>
              <option value="whatsapp">WhatsApp chat</option>
              <option value="phone">Phone call</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="mc-subject" className="block text-xs font-medium text-[var(--text-primary)]">
            Subject *
          </label>
          <input
            id="mc-subject"
            type="text"
            required
            value={form.subject}
            onChange={(e) => form.setSubject(e.target.value)}
            placeholder="Internship, freelance, or enquiry"
            className="mobile-touch-target w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="mc-message" className="block text-xs font-medium text-[var(--text-primary)]">
            Message *
          </label>
          <textarea
            id="mc-message"
            required
            rows={4}
            value={form.message}
            onChange={(e) => form.setMessage(e.target.value)}
            placeholder="Share role details, project scope, or preferred slot"
            className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>

        <div className="arch-subtle flex items-start gap-2.5 p-3">
          <input
            id="mc-dpdp"
            type="checkbox"
            checked={form.dpdpConsent}
            onChange={(e) => form.setDpdpConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#2563eb]"
          />
          <label htmlFor="mc-dpdp" className="text-xs leading-relaxed text-[var(--text-secondary)]">
            I consent to enquiry storage under the{" "}
            <Link href="/privacy" className="text-[var(--accent-link)] underline">
              India DPDP Privacy Policy
            </Link>
            .
          </label>
        </div>

        {form.errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs font-medium text-[var(--status-error-text)]"
          >
            <Icons.WarningCircle size={16} className="mt-0.5 shrink-0" />
            <span>{form.errorMsg}</span>
          </div>
        )}

        {form.successData && (
          <div
            role="status"
            className="space-y-2.5 rounded-lg border border-[var(--status-live-border)] bg-[var(--status-live-bg)] p-3.5 text-xs text-[var(--status-live-text)]"
          >
            <p className="font-medium">{form.successData.message}</p>
            {form.successData.whatsappUrl && (
              <a
                href={form.successData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-touch-target inline-flex items-center gap-2 rounded-lg bg-[#166534] px-4 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#14532d]"
              >
                <Icons.WhatsappLogo size={15} />
                <span>Open WhatsApp handoff</span>
              </a>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={form.submitting}
          className="mobile-touch-target flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-btn)] px-5 text-xs font-medium text-[var(--accent-btn-text)] transition-colors duration-150 hover:bg-[var(--accent-btn-hover)] disabled:opacity-60"
        >
          <Icons.PaperPlaneTilt size={15} />
          <span>{form.submitting ? "Sending..." : "Submit enquiry"}</span>
        </button>
      </form>

      <section className="space-y-2.5">
        <h2 className="font-display text-base font-medium text-[var(--text-primary)]">
          Quick FAQ
        </h2>
        {CONTACT_FAQS.map((faq, idx) => (
          <div key={faq.q} className="arch-card overflow-hidden">
            <button
              type="button"
              aria-expanded={openFaq === idx}
              onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              className="mobile-touch-target flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-medium text-[var(--text-primary)]"
            >
              <span>{faq.q}</span>
              <Icons.CaretDown
                size={15}
                className={`shrink-0 text-[var(--text-muted)] transition-transform duration-150 ${
                  openFaq === idx ? "rotate-180" : ""
                }`}
              />
            </button>
            {openFaq === idx && (
              <p className="border-t border-[var(--border-hairline)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                {faq.a}
              </p>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
