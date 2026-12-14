"use client";

import React, { useState } from "react";
import { useAppRuntime } from "@/lib/viewport";
import { CONTACT_FAQS } from "@/lib/useContactForm";
import { ContactInquiryForm } from "@/components/shared/ContactInquiryForm";
import { Icons } from "@/components/shared/BrandIcons";
import { PageSettle } from "@/components/shared/MotionPrimitives";

export function ContactDesktop() {
  const { bundle } = useAppRuntime();
  const { profile } = bundle;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.emailPrimary);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <PageSettle className="desktop-container py-12 space-y-14">
      <header className="space-y-2.5 border-b border-[var(--border-hairline)] pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-link)]">
          Direct Inquiry Desk · {profile.location}
        </p>
        <h1 className="font-display text-4xl font-medium tracking-tight text-[var(--text-primary)]">
          Contact Ezhilarasan M
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
          Reach out for SWE / Full-Stack internships, technical collaborations, or production
          client platforms. Submissions log directly to Cloud Firestore with Web3Forms notification
          and WhatsApp handoff.
        </p>
      </header>

      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-5 space-y-6">
          <div className="atelier-panel space-y-4 p-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--status-live-text)]">
              <span className="h-2 w-2 rounded-full bg-[var(--status-live-dot)]" />
              <span>{profile.availabilityBadge}</span>
            </div>

            <div className="space-y-3 border-t border-[var(--border-hairline)] pt-4 text-xs">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                    Primary Email
                  </p>
                  <a
                    href={`mailto:${profile.emailPrimary}`}
                    className="font-mono text-sm text-[var(--text-primary)] hover:text-[var(--accent-link)]"
                  >
                    {profile.emailPrimary}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  {copiedEmail ? <Icons.Check size={13} /> : <Icons.Copy size={13} />}
                  <span>{copiedEmail ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="border-t border-[var(--border-hairline)] pt-3">
                <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                  Alternate / Academic Email
                </p>
                <p className="font-mono text-xs text-[var(--text-secondary)]">
                  mu8754263278@gmail.com · {profile.emailAcademic}
                </p>
              </div>

              <div className="border-t border-[var(--border-hairline)] pt-3">
                <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                  Phone &amp; WhatsApp
                </p>
                <a
                  href="https://wa.me/918754263278"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 font-mono text-sm font-medium text-[var(--accent-link)] hover:underline"
                >
                  <Icons.WhatsappLogo size={16} />
                  <span>{profile.phone}</span>
                  <Icons.ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            <div className="flex gap-2.5 border-t border-[var(--border-hairline)] pt-4">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              >
                <Icons.GithubLogo size={15} />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              >
                <Icons.LinkedinLogo size={15} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Common Questions
            </p>
            {CONTACT_FAQS.map((item, idx) => {
              const expanded = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]"
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpenFaq(expanded ? null : idx)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-medium text-[var(--text-primary)]"
                  >
                    <span>{item.q}</span>
                    <Icons.CaretDown
                      size={14}
                      className={`shrink-0 transition-transform ${expanded ? "rotate-180" : ""}`}
                    />
                  </button>
                  {expanded && (
                    <p className="border-t border-[var(--border-hairline)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="col-span-7">
          <div className="atelier-panel p-8">
            <ContactInquiryForm />
          </div>
        </div>
      </div>
    </PageSettle>
  );
}
