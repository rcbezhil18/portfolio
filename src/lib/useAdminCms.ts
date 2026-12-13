"use client";

import { useCallback, useEffect, useState } from "react";
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { ADMIN_ALLOWED_EMAILS, getFirebaseClientAuth } from "@/lib/firebase";
import {
  adminDeleteCertification,
  adminDeleteEnquiry,
  adminDeleteExperience,
  adminDeleteProject,
  adminDeleteSkill,
  adminFetchEnquiries,
  adminSaveProfile,
  adminSeedAllCollections,
  adminUpdateEnquiryStatus,
  adminUpsertCertification,
  adminUpsertExperience,
  adminUpsertProject,
  adminUpsertSkill,
} from "@/lib/firestore-service";
import { useAppRuntime } from "@/lib/viewport";
import type {
  CertificationItem,
  EnquiryRecord,
  EnquiryStatus,
  ExperienceItem,
  ProfileSummary,
  ProjectItem,
  SkillItem,
} from "@/types/portfolio";

export type AdminTab =
  | "overview"
  | "profile"
  | "projects"
  | "skills"
  | "certifications"
  | "experience"
  | "enquiries";

export interface DeleteTarget {
  kind: "project" | "skill" | "certification" | "experience" | "enquiry";
  id: string;
  label: string;
}

export function useAdminCms() {
  const { bundle, refreshBundle } = useAppRuntime();
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(() => !getFirebaseClientAuth());
  const [authError, setAuthError] = useState<string | null>(null);

  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [signingIn, setSigningIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [busy, setBusy] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);

  // Local editable drafts
  const [profileOverride, setProfileDraft] = useState<ProfileSummary | null>(null);
  const profileDraft = profileOverride ?? bundle.profile;
  const [projectDraft, setProjectDraft] = useState<ProjectItem | null>(null);
  const [skillDraft, setSkillDraft] = useState<SkillItem | null>(null);
  const [certDraft, setCertDraft] = useState<CertificationItem | null>(null);
  const [expDraft, setExpDraft] = useState<ExperienceItem | null>(null);

  const isAllowlisted = Boolean(
    user?.email &&
      (ADMIN_ALLOWED_EMAILS as readonly string[]).includes(
        user.email.toLowerCase()
      )
  );

  const loadEnquiries = useCallback(async () => {
    try {
      const list = await adminFetchEnquiries();
      setEnquiries(list);
    } catch {
      // Permissions may fail if user not verified or rules un-deployed
    }
  }, []);

  useEffect(() => {
    const auth = getFirebaseClientAuth();
    if (!auth) return;
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (
        nextUser?.email &&
        (ADMIN_ALLOWED_EMAILS as readonly string[]).includes(
          nextUser.email.toLowerCase()
        )
      ) {
        void loadEnquiries();
      }
    });
    return () => unsub();
  }, [loadEnquiries]);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    const auth = getFirebaseClientAuth();
    if (!auth) {
      setAuthError("Firebase client SDK is not initialized.");
      return;
    }
    setSigningIn(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Google Sign-In failed.");
    } finally {
      setSigningIn(false);
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const auth = getFirebaseClientAuth();
    if (!auth) {
      setAuthError("Firebase client SDK is not initialized.");
      return;
    }
    setSigningIn(true);
    try {
      await signInWithEmailAndPassword(auth, emailInput.trim(), passwordInput);
      setPasswordInput("");
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Email Sign-In failed.");
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    const auth = getFirebaseClientAuth();
    if (auth) await signOut(auth);
    setEnquiries([]);
    setStatusBanner(null);
  };

  const runAction = async (label: string, fn: () => Promise<void>) => {
    setBusy(true);
    setStatusBanner(null);
    try {
      await fn();
      await refreshBundle();
      setStatusBanner({ ok: true, text: label });
    } catch (err) {
      setStatusBanner({
        ok: false,
        text: err instanceof Error ? err.message : "Operation failed. Check permissions or validation.",
      });
    } finally {
      setBusy(false);
    }
  };

  const seedFirestore = () =>
    runAction("Seeded all portfolio collections cleanly into Cloud Firestore.", async () => {
      await adminSeedAllCollections();
      await loadEnquiries();
    });

  const saveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    void runAction("Saved Profile settings to Firestore.", async () => {
      await adminSaveProfile({
        ...profileDraft,
        lastUpdated: new Date().toISOString().slice(0, 10),
      });
      setProfileDraft(null);
    });
  };

  const saveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectDraft) return;
    void runAction(`Saved project "${projectDraft.title}".`, async () => {
      await adminUpsertProject(projectDraft);
      setProjectDraft(null);
    });
  };

  const saveSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillDraft) return;
    void runAction(`Saved skill "${skillDraft.name}".`, async () => {
      await adminUpsertSkill(skillDraft);
      setSkillDraft(null);
    });
  };

  const saveCertification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certDraft) return;
    void runAction(`Saved certificate "${certDraft.title}".`, async () => {
      await adminUpsertCertification(certDraft);
      setCertDraft(null);
    });
  };

  const saveExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expDraft) return;
    void runAction(`Saved milestone "${expDraft.title}".`, async () => {
      await adminUpsertExperience(expDraft);
      setExpDraft(null);
    });
  };

  const updateEnquiryStatus = (id: string, status: EnquiryStatus) =>
    runAction(`Marked enquiry as ${status}.`, async () => {
      await adminUpdateEnquiryStatus(id, status);
      await loadEnquiries();
    });

  const confirmDelete = () => {
    if (!deleteTarget) return;
    const target = deleteTarget;
    void runAction(`Deleted ${target.kind} "${target.label}".`, async () => {
      if (target.kind === "project") await adminDeleteProject(target.id);
      if (target.kind === "skill") await adminDeleteSkill(target.id);
      if (target.kind === "certification") await adminDeleteCertification(target.id);
      if (target.kind === "experience") await adminDeleteExperience(target.id);
      if (target.kind === "enquiry") {
        await adminDeleteEnquiry(target.id);
        await loadEnquiries();
      }
      setDeleteTarget(null);
    });
  };

  const startNewProject = () =>
    setProjectDraft({
      id: `project-${Date.now().toString().slice(-4)}`,
      title: "",
      subtitle: "",
      track: "industry",
      category: "Full Stack Web",
      period: "2026",
      organization: "Freelance Client Build",
      featured: false,
      sortOrder: bundle.projects.length + 1,
      tags: ["Next.js", "Firebase"],
      techStack: ["Next.js", "TypeScript", "Firebase"],
      description: "",
      problem: "",
      solution: "",
      architecture: "",
      features: ["Responsive interface"],
      outcomes: ["Production release"],
      sdgs: ["SDG 9"],
      previewImage: "/projects/alamaari-interiors.png",
      liveUrl: "",
      githubUrl: "",
    });

  const startNewSkill = () =>
    setSkillDraft({
      id: `skill-${Date.now().toString().slice(-4)}`,
      name: "",
      category: "frontend-3d",
      categoryLabel: "Frontend, 3D & Cross-Platform",
      proficiency: 85,
      levelLabel: "Proficient",
      years: "2+ yrs",
      sortOrder: bundle.skills.length + 1,
    });

  const startNewCertification = () =>
    setCertDraft({
      id: `cert-${Date.now().toString().slice(-4)}`,
      sNo: bundle.certifications.length + 1,
      title: "",
      issuer: "",
      period: "2026",
      duration: "Completed",
      scoreOrLevel: "",
      group: "dev-dsa",
      sdgs: ["SDG 4"],
      justification: "",
      previewImage: "",
      pdfUrl: "",
      sortOrder: bundle.certifications.length + 1,
    });

  const startNewExperience = () =>
    setExpDraft({
      id: `exp-${Date.now().toString().slice(-4)}`,
      type: "hackathon",
      title: "",
      organization: "",
      location: "Tamil Nadu, India",
      period: "2026",
      highlight: "",
      description: "",
      skills: ["Software Engineering"],
      sdgs: ["SDG 9"],
      sortOrder: bundle.experience.length + 1,
    });

  return {
    bundle,
    user,
    authReady,
    isAllowlisted,
    authError,
    emailInput,
    setEmailInput,
    passwordInput,
    setPasswordInput,
    showPassword,
    setShowPassword,
    signingIn,
    handleGoogleSignIn,
    handleEmailSignIn,
    handleSignOut,
    activeTab,
    setActiveTab,
    busy,
    statusBanner,
    enquiries,
    loadEnquiries,
    seedFirestore,
    profileDraft,
    setProfileDraft,
    saveProfile,
    projectDraft,
    setProjectDraft,
    patchProject: (patch: Partial<ProjectItem>) =>
      setProjectDraft((prev) => (prev ? { ...prev, ...patch } : prev)),
    startNewProject,
    saveProject,
    skillDraft,
    setSkillDraft,
    patchSkill: (patch: Partial<SkillItem>) =>
      setSkillDraft((prev) => (prev ? { ...prev, ...patch } : prev)),
    startNewSkill,
    saveSkill,
    certDraft,
    setCertDraft,
    patchCert: (patch: Partial<CertificationItem>) =>
      setCertDraft((prev) => (prev ? { ...prev, ...patch } : prev)),
    startNewCertification,
    saveCertification,
    expDraft,
    setExpDraft,
    patchExp: (patch: Partial<ExperienceItem>) =>
      setExpDraft((prev) => (prev ? { ...prev, ...patch } : prev)),
    startNewExperience,
    saveExperience,
    updateEnquiryStatus,
    deleteTarget,
    setDeleteTarget,
    confirmDelete,
  };
}
