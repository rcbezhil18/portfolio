"use client";

import React from "react";
import Link from "next/link";
import { useContactForm } from "@/lib/useContactForm";
import { Icons } from "@/components/shared/BrandIcons";

const FIELD_CLASS =
  "w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none min-h-[44px]";

export function ContactInquiryForm({ compact = false }: { compact?: boolean }) {
  const form = useContactForm();

  return (
    <form onSubmit={form.handleSubmit} noValidate className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website-trap">Leave blank</label>
        <input
          id="contact-website-trap"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => form.setWebsite(e.target.value)}
        />
      </div>

      <div className={`grid grid-cols-1 gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div className="space-y-1.5">
          <label htmlFor="enquiry-name" className="block text-xs font-medium text-[var(--text-primary)]">
            Full name <span className="text-[var(--accent-award)]">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => form.setName(e.target.value)}
            placeholder="Your name or organization"
            className={FIELD_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="enquiry-email" className="block text-xs font-medium text-[var(--text-primary)]">
            Work or personal email <span className="text-[var(--accent-award)]">*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => form.setEmail(e.target.value)}
            placeholder="you@company.com"
            className={FIELD_CLASS}
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div className="space-y-1.5">
          <label htmlFor="enquiry-subject" className="block text-xs font-medium text-[var(--text-primary)]">
            Subject <span className="text-[var(--accent-award)]">*</span>
          </label>
          <input
            id="enquiry-subject"
            type="text"
            required
            value={form.subject}
            onChange={(e) => form.setSubject(e.target.value)}
            placeholder="SWE Internship / Product Build / Collaborations"
            className={FIELD_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="enquiry-phone" className="block text-xs font-medium text-[var(--text-primary)]">
            Phone or WhatsApp <span className="text-[var(--text-muted)]">(optional)</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => form.setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className={FIELD_CLASS}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <span className="block text-xs font-medium text-[var(--text-primary)]">
          Preferred response channel
        </span>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              { id: "email", label: "Email" },
              { id: "whatsapp", label: "WhatsApp" },
              { id: "phone", label: "Phone" },
            ] as const
          ).map((opt) => {
            const active = form.preferredMethod === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => form.setPreferredMethod(opt.id)}
                className={`min-h-[42px] rounded-lg border px-3 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--accent-primary)] bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="enquiry-message" className="block text-xs font-medium text-[var(--text-primary)]">
          Project brief or message <span className="text-[var(--accent-award)]">*</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={compact ? 4 : 5}
          required
          value={form.message}
          onChange={(e) => form.setMessage(e.target.value)}
          placeholder="Share role details, timeline, tech stack, or requirements..."
          className={`${FIELD_CLASS} resize-y`}
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/60 p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
        <input
          type="checkbox"
          checked={form.dpdpConsent}
          onChange={(e) => form.setDpdpConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--accent-primary)]"
        />
        <span>
          I consent under India DPDP Act 2023 to storing this message in Cloud Firestore solely to
          respond to my inquiry.{" "}
          <Link href="/privacy" className="font-medium text-[var(--accent-link)] underline">
            Privacy Notice
          </Link>
        </span>
      </label>

      {form.errorMsg && (
        <div
          role="alert"
          className="rounded-lg border border-red-600/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-[var(--status-error-text)]"
        >
          {form.errorMsg}
        </div>
      )}

      {form.successData && (
        <div
          role="status"
          className="space-y-2.5 rounded-xl border border-emerald-600/30 bg-emerald-500/10 p-4 text-xs"
        >
          <p className="font-medium text-[var(--status-live-text)]">{form.successData.message}</p>
          {form.successData.whatsappUrl && (
            <a
              href={form.successData.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#15803D] px-4 py-2 font-medium text-white transition-colors hover:bg-[#166534]"
            >
              <Icons.WhatsappLogo size={16} />
              <span>Send instantly on WhatsApp</span>
              <Icons.ArrowUpRight size={14} />
            </a>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={form.submitting}
        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-btn)] px-5 py-2.5 text-sm font-medium text-[var(--accent-btn-text)] transition-colors hover:bg-[var(--accent-btn-hover)] disabled:opacity-60"
      >
        <Icons.PaperPlaneTilt size={16} />
        <span>{form.submitting ? "Sending inquiry..." : "Send inquiry"}</span>
      </button>
    </form>
  );
}
