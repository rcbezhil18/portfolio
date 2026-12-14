"use client";

import React from "react";
import { useAdminCms, type AdminTab } from "@/lib/useAdminCms";
import { ADMIN_ALLOWED_EMAILS } from "@/lib/firebase";
import { Icons } from "@/components/shared/BrandIcons";

const MOBILE_TABS: Array<{ id: AdminTab; label: string }> = [
  { id: "overview", label: "Seed" },
  { id: "profile", label: "Profile" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certs" },
  { id: "experience", label: "Journey" },
  { id: "enquiries", label: "Inbox" },
];

const MOBILE_INPUT =
  "mobile-touch-target w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none";

export function AdminMobile() {
  const cms = useAdminCms();

  if (!cms.authReady) {
    return (
      <div className="mobile-container arch-enter py-12 text-center text-xs text-[var(--text-muted)]">
        Checking authentication...
      </div>
    );
  }

  if (!cms.user || !cms.isAllowlisted) {
    return (
      <div className="mobile-container arch-enter pt-6">
        <div className="arch-card mx-auto max-w-md space-y-5 p-5">
          <div className="space-y-1.5 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--accent-link)]">
              <Icons.LockKey size={20} />
            </div>
            <h1 className="font-display text-xl font-medium text-[var(--text-primary)]">
              Admin console
            </h1>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              Sign in with an allowlisted Firebase account to edit portfolio data.
            </p>
          </div>

          {cms.user && !cms.isAllowlisted && (
            <div
              role="alert"
              className="space-y-2.5 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-[var(--status-error-text)]"
            >
              <p className="break-words">
                {cms.user.email} is unauthorized. Allowed: {ADMIN_ALLOWED_EMAILS.join(", ")}
              </p>
              <button
                type="button"
                onClick={cms.handleSignOut}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#b91c1c] px-3 text-xs font-medium text-white hover:bg-[#991b1b]"
              >
                Sign out
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={cms.handleGoogleSignIn}
            disabled={cms.signingIn}
            className="mobile-touch-target flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-btn)] px-4 text-xs font-medium text-[var(--accent-btn-text)] transition-colors duration-150 hover:bg-[var(--accent-btn-hover)] disabled:opacity-60"
          >
            <Icons.ShieldCheck size={16} />
            <span>Sign in with Google</span>
          </button>

          <form onSubmit={cms.handleEmailSignIn} className="space-y-3">
            <div className="space-y-1">
              <label htmlFor="m-admin-email" className="block text-xs font-medium text-[var(--text-primary)]">
                Admin email
              </label>
              <input
                id="m-admin-email"
                type="email"
                required
                value={cms.emailInput}
                onChange={(e) => cms.setEmailInput(e.target.value)}
                placeholder="rcbezhil18@gmail.com"
                aria-label="Admin Email"
                className={MOBILE_INPUT}
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="m-admin-pass" className="block text-xs font-medium text-[var(--text-primary)]">
                Password
              </label>
              <div className="relative">
                <input
                  id="m-admin-pass"
                  type={cms.showPassword ? "text" : "password"}
                  required
                  value={cms.passwordInput}
                  onChange={(e) => cms.setPasswordInput(e.target.value)}
                  placeholder="Password"
                  aria-label="Admin Password"
                  className={`${MOBILE_INPUT} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => cms.setShowPassword((prev) => !prev)}
                  aria-label={cms.showPassword ? "Hide password" : "Show password"}
                  className="mobile-touch-target absolute top-0 right-0 inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  {cms.showPassword ? <Icons.EyeSlash size={18} /> : <Icons.Eye size={18} />}
                </button>
              </div>
            </div>

            {cms.authError && (
              <p role="alert" className="text-xs text-[var(--status-error-text)]">
                {cms.authError}
              </p>
            )}

            <button
              type="submit"
              disabled={cms.signingIn}
              className="mobile-touch-target w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)] disabled:opacity-60"
            >
              {cms.signingIn ? "Signing in..." : "Sign in with email"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mobile-container arch-enter space-y-5 pt-5">
      <header className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div className="min-w-0">
          <p className="truncate font-mono text-xs text-[var(--accent-link)]">
            {cms.user.email}
          </p>
          <h1 className="font-display text-xl font-medium text-[var(--text-primary)]">
            CMS editor
          </h1>
        </div>
        <button
          type="button"
          onClick={cms.handleSignOut}
          className="mobile-touch-target inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
        >
          <Icons.SignOut size={15} />
          <span>Exit</span>
        </button>
      </header>

      {cms.statusBanner && (
        <div
          role="status"
          className={`rounded-lg border p-3 text-xs font-medium ${
            cms.statusBanner.ok
              ? "border-[var(--status-live-border)] bg-[var(--status-live-bg)] text-[var(--status-live-text)]"
              : "border-red-500/30 bg-red-500/10 text-[var(--status-error-text)]"
          }`}
        >
          {cms.statusBanner.text}
        </div>
      )}

      <div
        className="mobile-scroll-strip pb-1"
        role="tablist"
        aria-label="Admin collections"
      >
        {MOBILE_TABS.map((tab) => {
          const active = cms.activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => cms.setActiveTab(tab.id)}
              className={`mobile-scroll-card inline-flex min-h-[40px] items-center rounded-lg px-3.5 text-xs font-medium transition-colors duration-150 ${
                active
                  ? "bg-[var(--accent-btn)] text-[var(--accent-btn-text)]"
                  : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {cms.activeTab === "overview" && (
        <div className="arch-card space-y-4 p-4">
          <h2 className="font-display text-base font-medium text-[var(--text-primary)]">
            Firestore batch seed
          </h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            Sync {cms.bundle.projects.length} builds, {cms.bundle.skills.length} skills, and{" "}
            {cms.bundle.certifications.length} certifications to Cloud Firestore.
          </p>
          <button
            type="button"
            onClick={cms.seedFirestore}
            disabled={cms.busy}
            className="mobile-touch-target w-full rounded-lg bg-[var(--accent-btn)] px-4 text-xs font-medium text-[var(--accent-btn-text)] transition-colors duration-150 hover:bg-[var(--accent-btn-hover)] disabled:opacity-60"
          >
            {cms.busy ? "Syncing..." : "Seed all collections"}
          </button>
        </div>
      )}

      {cms.activeTab === "profile" && (
        <form onSubmit={cms.saveProfile} className="arch-card space-y-3.5 p-4">
          <div className="space-y-1">
            <label htmlFor="m-prof-cgpa" className="block text-xs font-medium text-[var(--text-primary)]">
              CGPA
            </label>
            <input
              id="m-prof-cgpa"
              aria-label="CGPA"
              value={cms.profileDraft.cgpa}
              onChange={(e) => cms.setProfileDraft({ ...cms.profileDraft, cgpa: e.target.value })}
              placeholder="CGPA"
              className={MOBILE_INPUT}
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="m-prof-badge" className="block text-xs font-medium text-[var(--text-primary)]">
              Availability badge
            </label>
            <input
              id="m-prof-badge"
              aria-label="Availability Badge"
              value={cms.profileDraft.availabilityBadge}
              onChange={(e) =>
                cms.setProfileDraft({ ...cms.profileDraft, availabilityBadge: e.target.value })
              }
              placeholder="Availability badge"
              className={MOBILE_INPUT}
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="m-prof-bio" className="block text-xs font-medium text-[var(--text-primary)]">
              Bio summary
            </label>
            <textarea
              id="m-prof-bio"
              aria-label="Bio Summary"
              rows={3}
              value={cms.profileDraft.bio}
              onChange={(e) => cms.setProfileDraft({ ...cms.profileDraft, bio: e.target.value })}
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={cms.busy}
            className="mobile-touch-target w-full rounded-lg bg-[var(--accent-btn)] text-xs font-medium text-[var(--accent-btn-text)] transition-colors duration-150 hover:bg-[var(--accent-btn-hover)] disabled:opacity-60"
          >
            Save profile
          </button>
        </form>
      )}

      {cms.activeTab === "projects" && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {cms.bundle.projects.map((p) => (
            <div key={p.id} className="arch-subtle flex items-center justify-between gap-2 p-3">
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-[var(--text-primary)]">{p.title}</p>
                <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">{p.track}</p>
              </div>
              <button
                type="button"
                onClick={() => cms.setDeleteTarget({ kind: "project", id: p.id, label: p.title })}
                aria-label={`Remove ${p.title}`}
                className="mobile-touch-target inline-flex shrink-0 items-center justify-center rounded-lg text-[var(--status-error-text)] transition-colors duration-150 hover:bg-red-500/10"
              >
                <Icons.Trash size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {cms.activeTab === "skills" && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {cms.bundle.skills.map((s) => (
            <div key={s.id} className="arch-subtle flex items-center justify-between gap-2 p-3">
              <span className="min-w-0 truncate text-xs font-medium tabular-nums text-[var(--text-primary)]">
                {s.name} ({s.proficiency}%)
              </span>
              <button
                type="button"
                onClick={() => cms.setDeleteTarget({ kind: "skill", id: s.id, label: s.name })}
                aria-label={`Remove ${s.name}`}
                className="mobile-touch-target inline-flex shrink-0 items-center justify-center rounded-lg text-[var(--status-error-text)] transition-colors duration-150 hover:bg-red-500/10"
              >
                <Icons.Trash size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {cms.activeTab === "certifications" && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {cms.bundle.certifications.map((c) => (
            <div key={c.id} className="arch-subtle flex items-center justify-between gap-2 p-3">
              <span className="min-w-0 truncate font-mono text-xs tabular-nums text-[var(--text-primary)]">
                #{c.sNo} {c.title}
              </span>
              <button
                type="button"
                onClick={() =>
                  cms.setDeleteTarget({ kind: "certification", id: c.id, label: c.title })
                }
                aria-label={`Remove ${c.title}`}
                className="mobile-touch-target inline-flex shrink-0 items-center justify-center rounded-lg text-[var(--status-error-text)] transition-colors duration-150 hover:bg-red-500/10"
              >
                <Icons.Trash size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {cms.activeTab === "experience" && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {cms.bundle.experience.map((e) => (
            <div key={e.id} className="arch-subtle flex items-center justify-between gap-2 p-3">
              <span className="min-w-0 truncate text-xs font-medium text-[var(--text-primary)]">
                {e.title}
              </span>
              <button
                type="button"
                onClick={() =>
                  cms.setDeleteTarget({ kind: "experience", id: e.id, label: e.title })
                }
                aria-label={`Remove ${e.title}`}
                className="mobile-touch-target inline-flex shrink-0 items-center justify-center rounded-lg text-[var(--status-error-text)] transition-colors duration-150 hover:bg-red-500/10"
              >
                <Icons.Trash size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {cms.activeTab === "enquiries" && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {cms.enquiries.length === 0 ? (
            <p className="py-6 text-center text-xs text-[var(--text-muted)] sm:col-span-2">
              No enquiries yet.
            </p>
          ) : (
            cms.enquiries.map((enq) => (
              <div key={enq.id} className="arch-card space-y-2.5 p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-medium text-[var(--text-primary)]">{enq.subject}</p>
                  <span className="arch-tag shrink-0">{enq.status}</span>
                </div>
                <p className="truncate font-mono text-[11px] text-[var(--accent-link)]">
                  {enq.name} · {enq.email}
                </p>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{enq.message}</p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => void cms.updateEnquiryStatus(enq.id, "reviewed")}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
                  >
                    Mark reviewed
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      cms.setDeleteTarget({ kind: "enquiry", id: enq.id, label: enq.subject })
                    }
                    aria-label={`Remove ${enq.subject}`}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-lg px-3 text-xs font-medium text-[var(--status-error-text)] transition-colors duration-150 hover:bg-red-500/10"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {cms.deleteTarget && (
        <div
          className="no-print fixed inset-0 z-[120] flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm removal"
          onClick={() => cms.setDeleteTarget(null)}
        >
          <div
            className="arch-card w-full max-w-sm space-y-4 p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-display text-base font-medium text-[var(--text-primary)]">
              Confirm removal
            </h2>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              Remove {cms.deleteTarget.kind} &ldquo;{cms.deleteTarget.label}&rdquo; permanently?
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => cms.setDeleteTarget(null)}
                className="mobile-touch-target flex-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={cms.confirmDelete}
                className="mobile-touch-target flex-1 rounded-lg bg-[#b91c1c] text-xs font-medium text-white hover:bg-[#991b1b]"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
