"use client";

import React from "react";
import { useAdminCms, type AdminTab } from "@/lib/useAdminCms";
import { ADMIN_ALLOWED_EMAILS } from "@/lib/firebase";
import { ActionPill, Icons } from "@/components/shared/BrandIcons";
import type {
  CertificationGroup,
  ExperienceType,
  ProjectTrack,
  SkillCategory,
} from "@/types/portfolio";

const TABS: Array<{ id: AdminTab; label: string }> = [
  { id: "overview", label: "Overview & Seeder" },
  { id: "profile", label: "Profile" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "experience", label: "Experience" },
  { id: "enquiries", label: "Enquiries" },
];

const INPUT_CLASS =
  "w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-recessed)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none";

export function AdminDesktop() {
  const cms = useAdminCms();

  if (!cms.authReady) {
    return (
      <div className="desktop-container py-24">
        <div className="bezel-outer mx-auto max-w-md">
          <div className="bezel-inner p-8 text-center text-sm text-[var(--text-muted)]">
            Verifying Firebase Auth session...
          </div>
        </div>
      </div>
    );
  }

  if (!cms.user || !cms.isAllowlisted) {
    return (
      <div className="desktop-container py-16">
        <div className="bezel-outer mx-auto max-w-md">
          <div className="bezel-inner space-y-6 p-8">
            <div className="space-y-2 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--accent-soft-border)] bg-[var(--accent-soft-bg)] text-[var(--accent-primary)]">
                <Icons.LockKey size={24} />
              </div>
              <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Firebase Admin CMS
              </h1>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                Authenticated via Firebase Auth and enforced at database boundary by Cloud Firestore Security Rules.
              </p>
            </div>

            {cms.user && !cms.isAllowlisted && (
              <div
                role="alert"
                className="space-y-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs text-rose-200"
              >
                <p className="font-semibold">
                  Signed in as {cms.user.email}, which is not on the allowlist.
                </p>
                <p>Allowed emails: {ADMIN_ALLOWED_EMAILS.join(", ")}</p>
                <button
                  type="button"
                  onClick={cms.handleSignOut}
                  className="rounded-full bg-rose-600 px-3.5 py-1.5 text-xs font-semibold text-white"
                >
                  Sign Out
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={cms.handleGoogleSignIn}
              disabled={cms.signingIn}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-btn)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-btn-text)] hover:bg-[var(--accent-btn-hover)] disabled:opacity-60"
            >
              <Icons.ShieldCheck size={18} />
              <span>Continue with Google</span>
            </button>

            <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
              <div className="h-px flex-1 bg-[var(--border-hairline)]" />
              <span>or Firebase Email</span>
              <div className="h-px flex-1 bg-[var(--border-hairline)]" />
            </div>

            <form onSubmit={cms.handleEmailSignIn} className="space-y-4">
              <div className="space-y-1">
                <label htmlFor="admin-email" className="block text-xs font-semibold text-[var(--text-primary)]">
                  Admin Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={cms.emailInput}
                  onChange={(e) => cms.setEmailInput(e.target.value)}
                  placeholder="rcbezhil18@gmail.com"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="admin-pass" className="block text-xs font-semibold text-[var(--text-primary)]">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-pass"
                    type={cms.showPassword ? "text" : "password"}
                    required
                    value={cms.passwordInput}
                    onChange={(e) => cms.setPasswordInput(e.target.value)}
                    placeholder="Enter Firebase account password"
                    className={`${INPUT_CLASS} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => cms.setShowPassword((prev) => !prev)}
                    aria-label={cms.showPassword ? "Hide password" : "Show password"}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    {cms.showPassword ? <Icons.EyeSlash size={17} /> : <Icons.Eye size={17} />}
                  </button>
                </div>
              </div>

              {cms.authError && (
                <p role="alert" className="text-xs text-rose-400">
                  {cms.authError}
                </p>
              )}

              <button
                type="submit"
                disabled={cms.signingIn}
                className="w-full rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                {cms.signingIn ? "Signing In..." : "Sign In with Email"}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="desktop-container py-12 space-y-8">
      <header className="flex items-center justify-between gap-6 border-b border-[var(--border-hairline)] pb-6">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            Authenticated Workspace · {cms.user.email}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[var(--text-primary)]">
            Portfolio 2.0 Content Console
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
            Source: {cms.bundle.source}
          </span>
          <button
            type="button"
            onClick={cms.handleSignOut}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-rose-500/50"
          >
            <Icons.SignOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {cms.user && !cms.user.emailVerified && (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs text-amber-200">
          Notice: This Firebase Auth session reports emailVerified = false. Google Sign-In sessions verify email automatically for Firestore write rules.
        </div>
      )}

      {cms.statusBanner && (
        <div
          role="status"
          className={`rounded-2xl border px-4 py-3 text-xs font-medium ${
            cms.statusBanner.ok
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
              : "border-rose-500/40 bg-rose-500/10 text-rose-200"
          }`}
        >
          {cms.statusBanner.text}
        </div>
      )}

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Admin collections">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={cms.activeTab === tab.id}
            onClick={() => cms.setActiveTab(tab.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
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
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-7 bezel-outer">
            <div className="bezel-inner space-y-4 p-6">
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Sync Verified December 2026 Baseline to Firestore
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Push all 17 projects, 22 skills, 40 certifications, 9 experience entries, 2 coding benchmarks, and profile metadata into your Cloud Firestore Spark database in batch transactions.
              </p>
              <button type="button" onClick={cms.seedFirestore} disabled={cms.busy}>
                <ActionPill icon={<Icons.UploadSimple size={15} weight="bold" />}>
                  {cms.busy ? "Syncing..." : "1-Click Seed Firestore Collections"}
                </ActionPill>
              </button>
            </div>
          </div>

          <div className="col-span-5 grid grid-cols-2 gap-3">
            <div className="surface-recessed rounded-2xl p-4">
              <p className="text-xs text-[var(--text-muted)]">Projects</p>
              <p className="font-display text-3xl font-bold tabular-nums text-[var(--text-primary)]">
                {cms.bundle.projects.length}
              </p>
            </div>
            <div className="surface-recessed rounded-2xl p-4">
              <p className="text-xs text-[var(--text-muted)]">Skills</p>
              <p className="font-display text-3xl font-bold tabular-nums text-[var(--text-primary)]">
                {cms.bundle.skills.length}
              </p>
            </div>
            <div className="surface-recessed rounded-2xl p-4">
              <p className="text-xs text-[var(--text-muted)]">Certifications</p>
              <p className="font-display text-3xl font-bold tabular-nums text-[var(--text-primary)]">
                {cms.bundle.certifications.length}
              </p>
            </div>
            <div className="surface-recessed rounded-2xl p-4">
              <p className="text-xs text-[var(--text-muted)]">Enquiries</p>
              <p className="font-display text-3xl font-bold tabular-nums text-[var(--text-primary)]">
                {cms.enquiries.length}
              </p>
            </div>
          </div>
        </div>
      )}

      {cms.activeTab === "profile" && (
        <div className="bezel-outer">
          <form onSubmit={cms.saveProfile} className="bezel-inner space-y-4 p-6">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Edit Identity, CGPA &amp; Bio
            </h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-1">
                <label htmlFor="prof-name" className="text-xs font-semibold text-[var(--text-secondary)]">
                  Full Name
                </label>
                <input
                  id="prof-name"
                  value={cms.profileDraft.name}
                  onChange={(e) => cms.setProfileDraft({ ...cms.profileDraft, name: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="prof-cgpa" className="text-xs font-semibold text-[var(--text-secondary)]">
                  CGPA
                </label>
                <input
                  id="prof-cgpa"
                  value={cms.profileDraft.cgpa}
                  onChange={(e) => cms.setProfileDraft({ ...cms.profileDraft, cgpa: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="prof-badge" className="text-xs font-semibold text-[var(--text-secondary)]">
                  Availability Badge
                </label>
                <input
                  id="prof-badge"
                  value={cms.profileDraft.availabilityBadge}
                  onChange={(e) =>
                    cms.setProfileDraft({ ...cms.profileDraft, availabilityBadge: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label htmlFor="prof-bio" className="text-xs font-semibold text-[var(--text-secondary)]">
                  Bio Summary
                </label>
                <textarea
                  id="prof-bio"
                  rows={3}
                  value={cms.profileDraft.bio}
                  onChange={(e) => cms.setProfileDraft({ ...cms.profileDraft, bio: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="prof-obj" className="text-xs font-semibold text-[var(--text-secondary)]">
                  Career Objective
                </label>
                <textarea
                  id="prof-obj"
                  rows={3}
                  value={cms.profileDraft.careerObjective}
                  onChange={(e) =>
                    cms.setProfileDraft({ ...cms.profileDraft, careerObjective: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <button type="submit" disabled={cms.busy}>
              <ActionPill icon={<Icons.Check size={15} weight="bold" />}>Save Profile</ActionPill>
            </button>
          </form>
        </div>
      )}

      {cms.activeTab === "projects" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Manage Projects ({cms.bundle.projects.length})
            </h2>
            <button
              type="button"
              onClick={cms.startNewProject}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-btn)] px-4 py-2 text-xs font-semibold text-white"
            >
              <Icons.Plus size={15} />
              <span>Add Project</span>
            </button>
          </div>

          {cms.projectDraft && (
            <div className="bezel-outer">
              <form onSubmit={cms.saveProject} className="bezel-inner space-y-4 p-6">
                <div className="grid grid-cols-3 gap-4">
                  <input
                    aria-label="Project slug ID"
                    placeholder="slug-id"
                    value={cms.projectDraft.id}
                    onChange={(e) => cms.patchProject({ id: e.target.value.toLowerCase() })}
                    className={INPUT_CLASS}
                    required
                  />
                  <input
                    aria-label="Project title"
                    placeholder="Project Title"
                    value={cms.projectDraft.title}
                    onChange={(e) => cms.patchProject({ title: e.target.value })}
                    className={INPUT_CLASS}
                    required
                  />
                  <select
                    aria-label="Project track"
                    value={cms.projectDraft.track}
                    onChange={(e) =>
                      cms.patchProject({ track: e.target.value as ProjectTrack })
                    }
                    className={INPUT_CLASS}
                  >
                    <option value="industry">industry</option>
                    <option value="major-hackathon">major-hackathon</option>
                    <option value="academic-foundation">academic-foundation</option>
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <input
                    aria-label="Project subtitle"
                    placeholder="Subtitle"
                    value={cms.projectDraft.subtitle}
                    onChange={(e) => cms.patchProject({ subtitle: e.target.value })}
                    className={INPUT_CLASS}
                    required
                  />
                  <input
                    aria-label="Project category"
                    placeholder="Category"
                    value={cms.projectDraft.category}
                    onChange={(e) => cms.patchProject({ category: e.target.value })}
                    className={INPUT_CLASS}
                    required
                  />
                  <input
                    aria-label="Project period"
                    placeholder="Period"
                    value={cms.projectDraft.period}
                    onChange={(e) => cms.patchProject({ period: e.target.value })}
                    className={INPUT_CLASS}
                    required
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <input
                    aria-label="Live URL"
                    placeholder="Live URL (optional)"
                    value={cms.projectDraft.liveUrl ?? ""}
                    onChange={(e) => cms.patchProject({ liveUrl: e.target.value })}
                    className={INPUT_CLASS}
                  />
                  <input
                    aria-label="GitHub URL"
                    placeholder="GitHub URL (optional)"
                    value={cms.projectDraft.githubUrl ?? ""}
                    onChange={(e) => cms.patchProject({ githubUrl: e.target.value })}
                    className={INPUT_CLASS}
                  />
                  <input
                    aria-label="Preview image path"
                    placeholder="Preview image (/projects/file.png)"
                    value={cms.projectDraft.previewImage}
                    onChange={(e) => cms.patchProject({ previewImage: e.target.value })}
                    className={INPUT_CLASS}
                    required
                  />
                </div>

                <textarea
                  aria-label="Project description"
                  rows={2}
                  placeholder="Description (min 10 chars)"
                  value={cms.projectDraft.description}
                  onChange={(e) => cms.patchProject({ description: e.target.value })}
                  className={INPUT_CLASS}
                  required
                />

                <div className="grid grid-cols-3 gap-4">
                  <input
                    aria-label="Problem statement"
                    placeholder="Problem Statement"
                    value={cms.projectDraft.problem}
                    onChange={(e) => cms.patchProject({ problem: e.target.value })}
                    className={INPUT_CLASS}
                    required
                  />
                  <input
                    aria-label="Solution summary"
                    placeholder="Solution"
                    value={cms.projectDraft.solution}
                    onChange={(e) => cms.patchProject({ solution: e.target.value })}
                    className={INPUT_CLASS}
                    required
                  />
                  <input
                    aria-label="Architecture notes"
                    placeholder="Architecture"
                    value={cms.projectDraft.architecture}
                    onChange={(e) => cms.patchProject({ architecture: e.target.value })}
                    className={INPUT_CLASS}
                    required
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={cms.busy}
                    className="rounded-full bg-[var(--accent-btn)] px-5 py-2 text-xs font-semibold text-white"
                  >
                    Save Project
                  </button>
                  <button
                    type="button"
                    onClick={() => cms.setProjectDraft(null)}
                    className="rounded-full border border-[var(--border-strong)] px-5 py-2 text-xs text-[var(--text-secondary)]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            {cms.bundle.projects.map((p) => (
              <div
                key={p.id}
                className="surface-recessed flex items-center justify-between gap-4 rounded-xl p-4"
              >
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-[var(--text-primary)]">
                    {p.title}
                  </p>
                  <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                    {p.id} · {p.track}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => cms.setProjectDraft(p)}
                    aria-label={`Edit ${p.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    <Icons.PencilSimple size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      cms.setDeleteTarget({ kind: "project", id: p.id, label: p.title })
                    }
                    aria-label={`Remove ${p.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-rose-400 hover:bg-rose-500/15"
                  >
                    <Icons.Trash size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {cms.activeTab === "skills" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Manage Skills ({cms.bundle.skills.length})
            </h2>
            <button
              type="button"
              onClick={cms.startNewSkill}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-btn)] px-4 py-2 text-xs font-semibold text-white"
            >
              <Icons.Plus size={15} />
              <span>Add Skill</span>
            </button>
          </div>

          {cms.skillDraft && (
            <form onSubmit={cms.saveSkill} className="bezel-outer">
              <div className="bezel-inner grid grid-cols-5 gap-3 p-5">
                <input
                  aria-label="Skill slug ID"
                  placeholder="slug-id"
                  value={cms.skillDraft.id}
                  onChange={(e) => cms.patchSkill({ id: e.target.value.toLowerCase() })}
                  className={INPUT_CLASS}
                  required
                />
                <input
                  aria-label="Skill name"
                  placeholder="Skill Name"
                  value={cms.skillDraft.name}
                  onChange={(e) => cms.patchSkill({ name: e.target.value })}
                  className={INPUT_CLASS}
                  required
                />
                <select
                  aria-label="Skill category"
                  value={cms.skillDraft.category}
                  onChange={(e) =>
                    cms.patchSkill({ category: e.target.value as SkillCategory })
                  }
                  className={INPUT_CLASS}
                >
                  <option value="languages">languages</option>
                  <option value="frontend-3d">frontend-3d</option>
                  <option value="backend-cloud">backend-cloud</option>
                  <option value="applied-ai">applied-ai</option>
                  <option value="security-qa">security-qa</option>
                </select>
                <input
                  aria-label="Skill proficiency percentage"
                  type="number"
                  min={1}
                  max={100}
                  value={cms.skillDraft.proficiency}
                  onChange={(e) => cms.patchSkill({ proficiency: Number(e.target.value) })}
                  className={INPUT_CLASS}
                  required
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 rounded-full bg-[var(--accent-btn)] text-xs font-semibold text-white"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => cms.setSkillDraft(null)}
                    aria-label="Cancel skill edit"
                    className="rounded-full border border-[var(--border-strong)] px-3 text-xs text-[var(--text-secondary)]"
                  >
                    X
                  </button>
                </div>
              </div>
            </form>
          )}

          <div className="grid grid-cols-3 gap-3">
            {cms.bundle.skills.map((s) => (
              <div
                key={s.id}
                className="surface-recessed flex items-center justify-between gap-3 rounded-xl p-3.5"
              >
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-[var(--text-primary)]">
                    {s.name} ({s.proficiency}%)
                  </p>
                  <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                    {s.category}
                  </p>
                </div>
                <div className="flex shrink-0 gap-1.5">
                  <button
                    type="button"
                    onClick={() => cms.setSkillDraft(s)}
                    aria-label={`Edit ${s.name}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-secondary)]"
                  >
                    <Icons.PencilSimple size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      cms.setDeleteTarget({ kind: "skill", id: s.id, label: s.name })
                    }
                    aria-label={`Remove ${s.name}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-rose-400"
                  >
                    <Icons.Trash size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {cms.activeTab === "certifications" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Manage Certifications ({cms.bundle.certifications.length})
            </h2>
            <button
              type="button"
              onClick={cms.startNewCertification}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-btn)] px-4 py-2 text-xs font-semibold text-white"
            >
              <Icons.Plus size={15} />
              <span>Add Certificate</span>
            </button>
          </div>

          {cms.certDraft && (
            <form onSubmit={cms.saveCertification} className="bezel-outer">
              <div className="bezel-inner space-y-3 p-5">
                <div className="grid grid-cols-4 gap-3">
                  <input
                    aria-label="Certificate slug ID"
                    placeholder="slug-id"
                    value={cms.certDraft.id}
                    onChange={(e) => cms.patchCert({ id: e.target.value.toLowerCase() })}
                    className={INPUT_CLASS}
                    required
                  />
                  <input
                    aria-label="Certificate title"
                    placeholder="Title"
                    value={cms.certDraft.title}
                    onChange={(e) => cms.patchCert({ title: e.target.value })}
                    className={INPUT_CLASS}
                    required
                  />
                  <input
                    aria-label="Certificate issuer"
                    placeholder="Issuer"
                    value={cms.certDraft.issuer}
                    onChange={(e) => cms.patchCert({ issuer: e.target.value })}
                    className={INPUT_CLASS}
                    required
                  />
                  <select
                    aria-label="Certificate group"
                    value={cms.certDraft.group}
                    onChange={(e) =>
                      cms.patchCert({ group: e.target.value as CertificationGroup })
                    }
                    className={INPUT_CLASS}
                  >
                    <option value="nptel-swayam">nptel-swayam</option>
                    <option value="cloud-ai">cloud-ai</option>
                    <option value="dev-dsa">dev-dsa</option>
                    <option value="enterprise-automation">enterprise-automation</option>
                    <option value="workshop">workshop</option>
                    <option value="membership">membership</option>
                  </select>
                </div>
                <input
                  aria-label="Certificate justification"
                  placeholder="Justification"
                  value={cms.certDraft.justification}
                  onChange={(e) => cms.patchCert({ justification: e.target.value })}
                  className={INPUT_CLASS}
                  required
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="rounded-full bg-[var(--accent-btn)] px-4 py-1.5 text-xs font-semibold text-white"
                  >
                    Save Certificate
                  </button>
                  <button
                    type="button"
                    onClick={() => cms.setCertDraft(null)}
                    className="rounded-full border border-[var(--border-strong)] px-4 py-1.5 text-xs text-[var(--text-secondary)]"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          )}

          <div className="grid grid-cols-2 gap-3">
            {cms.bundle.certifications.map((c) => (
              <div
                key={c.id}
                className="surface-recessed flex items-center justify-between gap-3 rounded-xl p-3.5"
              >
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-[var(--text-primary)]">
                    #{c.sNo} {c.title}
                  </p>
                  <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                    {c.issuer} · {c.period}
                  </p>
                </div>
                <div className="flex shrink-0 gap-1.5">
                  <button
                    type="button"
                    onClick={() => cms.setCertDraft(c)}
                    aria-label={`Edit ${c.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-secondary)]"
                  >
                    <Icons.PencilSimple size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      cms.setDeleteTarget({ kind: "certification", id: c.id, label: c.title })
                    }
                    aria-label={`Remove ${c.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-rose-400"
                  >
                    <Icons.Trash size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {cms.activeTab === "experience" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Manage Experience ({cms.bundle.experience.length})
            </h2>
            <button
              type="button"
              onClick={cms.startNewExperience}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-btn)] px-4 py-2 text-xs font-semibold text-white"
            >
              <Icons.Plus size={15} />
              <span>Add Milestone</span>
            </button>
          </div>

          {cms.expDraft && (
            <form onSubmit={cms.saveExperience} className="bezel-outer">
              <div className="bezel-inner space-y-3 p-5">
                <div className="grid grid-cols-4 gap-3">
                  <input
                    aria-label="Experience slug ID"
                    placeholder="slug-id"
                    value={cms.expDraft.id}
                    onChange={(e) => cms.patchExp({ id: e.target.value.toLowerCase() })}
                    className={INPUT_CLASS}
                    required
                  />
                  <input
                    aria-label="Role or award title"
                    placeholder="Role / Award Title"
                    value={cms.expDraft.title}
                    onChange={(e) => cms.patchExp({ title: e.target.value })}
                    className={INPUT_CLASS}
                    required
                  />
                  <input
                    aria-label="Organization"
                    placeholder="Organization"
                    value={cms.expDraft.organization}
                    onChange={(e) => cms.patchExp({ organization: e.target.value })}
                    className={INPUT_CLASS}
                    required
                  />
                  <select
                    aria-label="Experience type"
                    value={cms.expDraft.type}
                    onChange={(e) =>
                      cms.patchExp({ type: e.target.value as ExperienceType })
                    }
                    className={INPUT_CLASS}
                  >
                    <option value="internship">internship</option>
                    <option value="education">education</option>
                    <option value="hackathon">hackathon</option>
                    <option value="competition">competition</option>
                    <option value="leadership">leadership</option>
                    <option value="peer-teaching">peer-teaching</option>
                    <option value="paper">paper</option>
                  </select>
                </div>
                <textarea
                  aria-label="Experience description"
                  rows={2}
                  placeholder="Description"
                  value={cms.expDraft.description}
                  onChange={(e) => cms.patchExp({ description: e.target.value })}
                  className={INPUT_CLASS}
                  required
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="rounded-full bg-[var(--accent-btn)] px-4 py-1.5 text-xs font-semibold text-white"
                  >
                    Save Milestone
                  </button>
                  <button
                    type="button"
                    onClick={() => cms.setExpDraft(null)}
                    className="rounded-full border border-[var(--border-strong)] px-4 py-1.5 text-xs text-[var(--text-secondary)]"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          )}

          <div className="space-y-2.5">
            {cms.bundle.experience.map((e) => (
              <div
                key={e.id}
                className="surface-recessed flex items-center justify-between gap-4 rounded-xl p-4"
              >
                <div>
                  <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                    {e.title} · {e.organization}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    {e.type} · {e.period}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => cms.setExpDraft(e)}
                    aria-label={`Edit ${e.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-secondary)]"
                  >
                    <Icons.PencilSimple size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      cms.setDeleteTarget({ kind: "experience", id: e.id, label: e.title })
                    }
                    aria-label={`Remove ${e.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-rose-400"
                  >
                    <Icons.Trash size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {cms.activeTab === "enquiries" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Visitor Enquiries ({cms.enquiries.length})
            </h2>
            <button
              type="button"
              onClick={() => void cms.loadEnquiries()}
              className="rounded-full border border-[var(--border-strong)] px-4 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
            >
              Refresh Inbox
            </button>
          </div>

          {cms.enquiries.length === 0 ? (
            <div className="surface-recessed rounded-2xl p-8 text-center text-sm text-[var(--text-muted)]">
              No enquiries recorded yet.
            </div>
          ) : (
            <div className="space-y-3">
              {cms.enquiries.map((enq) => (
                <div key={enq.id} className="bezel-outer">
                  <div className="bezel-inner flex items-start justify-between gap-6 p-5">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                          {enq.name}
                        </span>
                        <span className="font-mono text-xs text-[var(--accent-secondary)]">
                          {enq.email}
                        </span>
                        <span className="rounded-full border border-[var(--border-hairline)] px-2 py-0.5 font-mono text-[10px] uppercase text-[var(--text-muted)]">
                          {enq.status}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[var(--text-primary)]">
                        {enq.subject}
                      </p>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {enq.message}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void cms.updateEnquiryStatus(enq.id, "reviewed")}
                        className="rounded-full border border-[var(--border-strong)] px-3 py-1 text-[11px] font-semibold text-[var(--text-primary)]"
                      >
                        Mark Reviewed
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          cms.setDeleteTarget({
                            kind: "enquiry",
                            id: enq.id,
                            label: enq.subject,
                          })
                        }
                        aria-label={`Remove enquiry from ${enq.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-rose-400"
                      >
                        <Icons.Trash size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {cms.deleteTarget && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm deletion"
          onClick={() => cms.setDeleteTarget(null)}
        >
          <div
            className="bezel-outer w-full max-w-md shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bezel-inner space-y-4 p-6">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Confirm Deletion
              </h2>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                Delete {cms.deleteTarget.kind} &ldquo;{cms.deleteTarget.label}&rdquo; permanently from Cloud Firestore?
              </p>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => cms.setDeleteTarget(null)}
                  className="rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={cms.confirmDelete}
                  className="rounded-full bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
                >
                  Delete Permanently
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
