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
  "mobile-touch-target w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-recessed)] px-3.5 text-sm text-[var(--text-primary)]";

export function AdminMobile() {
  const cms = useAdminCms();

  if (!cms.authReady) {
    return (
      <div className="mobile-container py-12 text-center text-xs text-[var(--text-muted)]">
        Checking authentication...
      </div>
    );
  }

  if (!cms.user || !cms.isAllowlisted) {
    return (
      <div className="mobile-container pt-6">
        <div className="bezel-outer">
          <div className="bezel-inner space-y-5 p-5">
            <div className="space-y-1 text-center">
              <Icons.LockKey size={26} className="mx-auto text-[var(--accent-primary)]" />
              <h1 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Admin Console
              </h1>
              <p className="text-xs text-[var(--text-secondary)]">
                Sign in with an allowlisted Firebase account to edit Portfolio 2.0.
              </p>
            </div>

            {cms.user && !cms.isAllowlisted && (
              <div className="space-y-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-200">
                <p>{cms.user.email} is unauthorized. Allowed: {ADMIN_ALLOWED_EMAILS.join(", ")}</p>
                <button
                  type="button"
                  onClick={cms.handleSignOut}
                  className="rounded-full bg-rose-600 px-3 py-1 text-xs font-semibold text-white"
                >
                  Sign Out
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={cms.handleGoogleSignIn}
              disabled={cms.signingIn}
              className="mobile-touch-target flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-btn)] px-4 text-xs font-semibold text-[var(--accent-btn-text)]"
            >
              <Icons.ShieldCheck size={16} />
              <span>Sign in with Google</span>
            </button>

            <form onSubmit={cms.handleEmailSignIn} className="space-y-3">
              <input
                type="email"
                required
                value={cms.emailInput}
                onChange={(e) => cms.setEmailInput(e.target.value)}
                placeholder="Admin Email"
                aria-label="Admin Email"
                className={MOBILE_INPUT}
              />

              <div className="relative">
                <input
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
                  className="mobile-touch-target absolute top-0 right-1 inline-flex items-center justify-center text-[var(--text-muted)]"
                >
                  {cms.showPassword ? <Icons.EyeSlash size={18} /> : <Icons.Eye size={18} />}
                </button>
              </div>

              {cms.authError && <p className="text-xs text-rose-400">{cms.authError}</p>}

              <button
                type="submit"
                disabled={cms.signingIn}
                className="mobile-touch-target w-full rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)]"
              >
                Sign In with Email
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mobile-container space-y-5 pt-5">
      <header className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate font-mono text-[10px] text-[var(--accent-primary)]">
            {cms.user.email}
          </p>
          <h1 className="font-display text-xl font-bold text-[var(--text-primary)]">
            CMS Editor
          </h1>
        </div>
        <button
          type="button"
          onClick={cms.handleSignOut}
          className="mobile-touch-target inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] px-3 text-xs text-[var(--text-primary)]"
        >
          <Icons.SignOut size={15} />
          <span>Exit</span>
        </button>
      </header>

      {cms.statusBanner && (
        <div
          className={`rounded-xl border p-3 text-xs ${
            cms.statusBanner.ok
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
              : "border-rose-500/40 bg-rose-500/10 text-rose-200"
          }`}
        >
          {cms.statusBanner.text}
        </div>
      )}

      <div className="mobile-scroll-strip pb-1">
        {MOBILE_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => cms.setActiveTab(tab.id)}
            className={`mobile-scroll-card mobile-touch-target inline-flex items-center rounded-full px-4 text-xs font-semibold ${
              cms.activeTab === tab.id
                ? "bg-[var(--accent-btn)] text-[var(--accent-btn-text)]"
                : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {cms.activeTab === "overview" && (
        <div className="bezel-outer">
          <div className="bezel-inner space-y-4 p-4">
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              Firestore Batch Seed
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Sync {cms.bundle.projects.length} builds, {cms.bundle.skills.length} skills, and {cms.bundle.certifications.length} certifications to Cloud Firestore.
            </p>
            <button
              type="button"
              onClick={cms.seedFirestore}
              disabled={cms.busy}
              className="mobile-touch-target w-full rounded-full bg-[var(--accent-btn)] px-4 text-xs font-semibold text-white"
            >
              {cms.busy ? "Syncing..." : "Seed All Collections"}
            </button>
          </div>
        </div>
      )}

      {cms.activeTab === "profile" && (
        <form onSubmit={cms.saveProfile} className="bezel-outer">
          <div className="bezel-inner space-y-3 p-4">
            <input
              aria-label="CGPA"
              value={cms.profileDraft.cgpa}
              onChange={(e) => cms.setProfileDraft({ ...cms.profileDraft, cgpa: e.target.value })}
              placeholder="CGPA"
              className={MOBILE_INPUT}
            />
            <input
              aria-label="Availability Badge"
              value={cms.profileDraft.availabilityBadge}
              onChange={(e) =>
                cms.setProfileDraft({ ...cms.profileDraft, availabilityBadge: e.target.value })
              }
              placeholder="Availability Badge"
              className={MOBILE_INPUT}
            />
            <textarea
              aria-label="Bio Summary"
              rows={3}
              value={cms.profileDraft.bio}
              onChange={(e) => cms.setProfileDraft({ ...cms.profileDraft, bio: e.target.value })}
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-recessed)] p-3 text-sm text-[var(--text-primary)]"
            />
            <button
              type="submit"
              disabled={cms.busy}
              className="mobile-touch-target w-full rounded-full bg-[var(--accent-btn)] text-xs font-semibold text-white"
            >
              Save Profile
            </button>
          </div>
        </form>
      )}

      {cms.activeTab === "projects" && (
        <div className="space-y-3">
          {cms.bundle.projects.map((p) => (
            <div key={p.id} className="surface-recessed flex items-center justify-between rounded-xl p-3">
              <div className="min-w-0 pr-2">
                <p className="truncate text-xs font-bold text-[var(--text-primary)]">{p.title}</p>
                <p className="truncate font-mono text-[10px] text-[var(--text-muted)]">{p.track}</p>
              </div>
              <button
                type="button"
                onClick={() => cms.setDeleteTarget({ kind: "project", id: p.id, label: p.title })}
                aria-label={`Remove ${p.title}`}
                className="mobile-touch-target inline-flex items-center justify-center text-rose-400"
              >
                <Icons.Trash size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {cms.activeTab === "skills" && (
        <div className="space-y-2.5">
          {cms.bundle.skills.map((s) => (
            <div key={s.id} className="surface-recessed flex items-center justify-between rounded-xl p-3">
              <span className="text-xs font-semibold text-[var(--text-primary)]">
                {s.name} ({s.proficiency}%)
              </span>
              <button
                type="button"
                onClick={() => cms.setDeleteTarget({ kind: "skill", id: s.id, label: s.name })}
                aria-label={`Remove ${s.name}`}
                className="mobile-touch-target inline-flex items-center justify-center text-rose-400"
              >
                <Icons.Trash size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {cms.activeTab === "certifications" && (
        <div className="space-y-2.5">
          {cms.bundle.certifications.map((c) => (
            <div key={c.id} className="surface-recessed flex items-center justify-between rounded-xl p-3">
              <span className="truncate pr-2 text-xs text-[var(--text-primary)]">
                #{c.sNo} {c.title}
              </span>
              <button
                type="button"
                onClick={() =>
                  cms.setDeleteTarget({ kind: "certification", id: c.id, label: c.title })
                }
                aria-label={`Remove ${c.title}`}
                className="mobile-touch-target inline-flex items-center justify-center text-rose-400"
              >
                <Icons.Trash size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {cms.activeTab === "experience" && (
        <div className="space-y-2.5">
          {cms.bundle.experience.map((e) => (
            <div key={e.id} className="surface-recessed flex items-center justify-between rounded-xl p-3">
              <span className="truncate pr-2 text-xs text-[var(--text-primary)]">
                {e.title}
              </span>
              <button
                type="button"
                onClick={() =>
                  cms.setDeleteTarget({ kind: "experience", id: e.id, label: e.title })
                }
                aria-label={`Remove ${e.title}`}
                className="mobile-touch-target inline-flex items-center justify-center text-rose-400"
              >
                <Icons.Trash size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {cms.activeTab === "enquiries" && (
        <div className="space-y-3">
          {cms.enquiries.length === 0 ? (
            <p className="text-center text-xs text-[var(--text-muted)] py-6">No enquiries yet.</p>
          ) : (
            cms.enquiries.map((enq) => (
              <div key={enq.id} className="surface-recessed space-y-2 rounded-xl p-3.5">
                <p className="text-xs font-bold text-[var(--text-primary)]">{enq.subject}</p>
                <p className="font-mono text-[10px] text-[var(--accent-secondary)]">
                  {enq.name} · {enq.email}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">{enq.message}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => void cms.updateEnquiryStatus(enq.id, "reviewed")}
                    className="rounded-full border border-[var(--border-strong)] px-3 py-1 text-[11px] text-[var(--text-primary)]"
                  >
                    Mark Reviewed
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      cms.setDeleteTarget({ kind: "enquiry", id: enq.id, label: enq.subject })
                    }
                    className="rounded-full px-3 py-1 text-[11px] text-rose-400"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {cms.deleteTarget && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => cms.setDeleteTarget(null)}
        >
          <div className="bezel-outer w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
            <div className="bezel-inner space-y-4 p-5">
              <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                Delete {cms.deleteTarget.kind}?
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Remove &ldquo;{cms.deleteTarget.label}&rdquo; permanently?
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => cms.setDeleteTarget(null)}
                  className="mobile-touch-target flex-1 rounded-full border border-[var(--border-strong)] text-xs text-[var(--text-primary)]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={cms.confirmDelete}
                  className="mobile-touch-target flex-1 rounded-full bg-rose-600 text-xs font-semibold text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
