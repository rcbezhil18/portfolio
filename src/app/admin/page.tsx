"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Mail,
  Database,
  ShieldAlert,
  Download,
  Plus,
  LogOut,
  Trash2,
  Edit2,
  Save,
  X,
  FileText,
  User,
  GraduationCap,
  Award,
  RefreshCw,
  Sparkles,
  Eye,
  EyeOff,
} from "lucide-react";
import ConfirmModal from "@/components/ui/ConfirmModal";
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User as FirebaseUser,
} from "firebase/auth";
import { getFirebaseClientAuth, isFirebaseConfigured } from "@/lib/firebase";
import { runAdminCopilot, type AdminProjectDraft, type AdminReplyDraft } from "@/lib/ai-client";
import { AdminSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/ToastProvider";
import {
  getEnquiries,
  deleteEnquiry,
  getProjects,
  getSkills,
  getEducation,
  getBio,
  getCertifications,
  saveProject,
  deleteProject,
  saveSkill,
  deleteSkill,
  saveEducation,
  deleteEducation,
  saveBio,
  saveCertificate,
  deleteCertificate,
  seedCuratedFirestore,
  type Enquiry,
  type Project,
  type Skill,
  type EducationItem,
  type BioData,
  type Certificate,
} from "@/lib/supabase";
import confetti from "canvas-confetti";

const SKILL_CATEGORIES = [
  "Languages",
  "Frontend & UI",
  "Backend & Databases",
  "AI, Cloud & QA",
];

async function fetchAdminDataset() {
  const [enqs, projs, sks, edList, bioData, certList] = await Promise.all([
    getEnquiries().catch(() => [] as Enquiry[]),
    getProjects(),
    getSkills(),
    getEducation(),
    getBio(),
    getCertifications(),
  ]);
  return { enqs, projs, sks, edList, bioData, certList };
}

export default function AdminDashboard() {
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [adminAccess, setAdminAccess] = useState<{
    uid: string;
    status: "authorized" | "denied";
    reason?: string;
  } | null>(null);

  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [edus, setEdus] = useState<EducationItem[]>([]);
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [bioState, setBioState] = useState<BioData>({
    objective: "",
    biography: "",
    gpaValue: "7.57",
  });
  const [seeding, setSeeding] = useState(false);

  const [activeTab, setActiveTab] = useState<
    "messages" | "projects" | "skills" | "certs" | "bio"
  >("messages");

  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [editingSkill, setEditingSkill] = useState<Partial<Skill> | null>(null);
  const [editingEdu, setEditingEdu] = useState<Partial<EducationItem> | null>(null);
  const [editingCert, setEditingCert] = useState<Partial<Certificate> | null>(null);
  const [aiNotes, setAiNotes] = useState("");
  const [aiDraftingProject, setAiDraftingProject] = useState(false);
  const [aiReplyingId, setAiReplyingId] = useState<string | null>(null);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, AdminReplyDraft>>({});
  const [pendingConfirm, setPendingConfirm] = useState<{
    title: string;
    description: string;
    confirmLabel: string;
    variant: "danger" | "warning";
    onConfirm: () => void;
  } | null>(null);
  const { showToast } = useToast();

  const requestDelete = (
    title: string,
    description: string,
    action: () => Promise<void>
  ) => {
    setPendingConfirm({
      title,
      description,
      confirmLabel: "Delete",
      variant: "danger",
      onConfirm: () => {
        setPendingConfirm(null);
        void action()
          .then(() => showToast("Deleted from Firestore.", "success"))
          .catch(() => showToast("Failed to delete item from Firestore.", "error"));
      },
    });
  };

  const adminStatus: "unauthenticated" | "checking" | "authorized" | "denied" = !firebaseUser
    ? "unauthenticated"
    : adminAccess?.uid === firebaseUser.uid
      ? adminAccess.status
      : "checking";

  const handleAiDraftProject = async () => {
    if (!firebaseUser || aiNotes.trim().length < 8) {
      showToast("Enter project bullets/notes first (at least 8 chars).", "error");
      return;
    }
    setAiDraftingProject(true);
    try {
      const idToken = await firebaseUser.getIdToken();
      const draft = await runAdminCopilot<AdminProjectDraft>({
        mode: "project-draft",
        promptInput: aiNotes,
        idToken,
      });
      setEditingProject((prev) => ({
        ...(prev || {}),
        title: draft.title || prev?.title || "",
        category: draft.category || prev?.category || "Full Stack Development",
        description: draft.description || prev?.description || "",
        problem: draft.problem || prev?.problem || "",
        solution: draft.solution || prev?.solution || "",
        architecture: draft.architecture || prev?.architecture || "",
        databaseSchema: draft.databaseSchema || prev?.databaseSchema || "",
        flowDiagram: draft.flowDiagram || prev?.flowDiagram || "",
        tags: draft.tags || prev?.tags || [],
        techStack: draft.techStack || prev?.techStack || [],
        features: draft.features || prev?.features || [],
      }));
      showToast("Drafted case-study fields with Gemini AI", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to draft project with Gemini.", "error");
    } finally {
      setAiDraftingProject(false);
    }
  };

  const handleAiDraftReply = async (enq: Enquiry) => {
    if (!firebaseUser) return;
    setAiReplyingId(enq.id);
    try {
      const idToken = await firebaseUser.getIdToken();
      const draft = await runAdminCopilot<AdminReplyDraft>({
        mode: "reply-draft",
        promptInput: `From: ${enq.name} (${enq.email}) via ${enq.method}\nSubject: ${enq.subject}\nMessage: ${enq.message}`,
        idToken,
      });
      setReplyDrafts((prev) => ({ ...prev, [enq.id]: draft }));
      showToast(`Generated reply draft for ${enq.name}`, "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to draft reply with Gemini.", "error");
    } finally {
      setAiReplyingId(null);
    }
  };

  const triggerCelebration = () => {
    confetti({ particleCount: 50, angle: 60, spread: 55, origin: { x: 0 } });
    confetti({ particleCount: 50, angle: 120, spread: 55, origin: { x: 1 } });
  };

  const applyDataset = useCallback(
    (data: Awaited<ReturnType<typeof fetchAdminDataset>>) => {
      setEnquiries(data.enqs);
      setProjects(data.projs);
      setSkills(data.sks);
      setEdus(data.edList);
      setBioState(data.bioData);
      setCerts(data.certList);
    },
    []
  );

  const loadAllData = useCallback(async () => {
    const data = await fetchAdminDataset();
    applyDataset(data);
  }, [applyDataset]);

  useEffect(() => {
    const auth = getFirebaseClientAuth();
    if (!auth) {
      const id = window.setTimeout(() => setAuthReady(true), 0);
      return () => window.clearTimeout(id);
    }
    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!firebaseUser) return;
    let active = true;
    (async () => {
      try {
        await firebaseUser.getIdToken(true);
        const enqs = await getEnquiries();
        const [projs, sks, edList, bioData, certList] = await Promise.all([
          getProjects(),
          getSkills(),
          getEducation(),
          getBio(),
          getCertifications(),
        ]);
        if (!active) return;
        applyDataset({ enqs, projs, sks, edList, bioData, certList });
        setAdminAccess({ uid: firebaseUser.uid, status: "authorized" });
      } catch (err) {
        if (!active) return;
        setAdminAccess({
          uid: firebaseUser.uid,
          status: "denied",
          reason: err instanceof Error ? err.message : "Permission denied by Firestore Security Rules.",
        });
      }
    })();
    return () => {
      active = false;
    };
  }, [firebaseUser, applyDataset]);

  const handleGoogleSignIn = async () => {
    const auth = getFirebaseClientAuth();
    if (!auth) {
      setAuthError("Firebase Authentication is not configured.");
      return;
    }
    setAuthError(null);
    setSigningIn(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      triggerCelebration();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Google Sign-In failed.");
    } finally {
      setSigningIn(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const auth = getFirebaseClientAuth();
    if (!auth) {
      setAuthError("Firebase Authentication is not configured.");
      return;
    }
    setAuthError(null);
    setSigningIn(true);
    try {
      await signInWithEmailAndPassword(auth, emailInput.trim(), passwordInput);
      setPasswordInput("");
      triggerCelebration();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Invalid Firebase email or password.");
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    const auth = getFirebaseClientAuth();
    if (auth) await signOut(auth);
    setAdminAccess(null);
    setEmailInput("");
    setPasswordInput("");
    setEnquiries([]);
  };

  const handleSeedFirestore = () => {
    setPendingConfirm({
      title: "Seed Portfolio Data",
      description:
        "Seed all curated major projects (7), skills (17), certificates (8), education, gallery, blogs, and bio into Cloud Firestore?",
      confirmLabel: "Seed Firestore",
      variant: "warning",
      onConfirm: () => {
        setPendingConfirm(null);
        void executeSeedFirestore();
      },
    });
  };

  const executeSeedFirestore = async () => {
    setSeeding(true);
    try {
      const counts = await seedCuratedFirestore();
      await loadAllData();
      triggerCelebration();
      showToast(
        `Seeded Firestore: ${counts.projects} projects, ${counts.skills} skills, ${counts.certificates} certificates, ${counts.gallery} gallery items.`,
        "success"
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to seed Firestore.", "error");
    } finally {
      setSeeding(false);
    }
  };

  const exportMessages = () => {
    if (enquiries.length === 0) return;
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(enquiries, null, 2)
    )}`;
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", jsonString);
    downloadAnchor.setAttribute(
      "download",
      `ezhil_tech_enquiries_${new Date().toISOString().split("T")[0]}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleDeleteEnquiry = (id: string) => {
    requestDelete(
      "Delete Enquiry",
      "Delete this enquiry permanently from Firestore? This cannot be undone.",
      async () => {
        await deleteEnquiry(id);
        setEnquiries((prev) => prev.filter((item) => item.id !== id));
      }
    );
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject?.id || !editingProject?.title) {
      showToast("Project slug ID and Title are required.", "error");
      return;
    }

    const tagsArray =
      typeof editingProject.tags === "string"
        ? (editingProject.tags as string).split(",").map((t) => t.trim()).filter(Boolean)
        : editingProject.tags || ["Next.js"];

    const galleryArray =
      typeof editingProject.gallery === "string"
        ? (editingProject.gallery as string).split(",").map((g) => g.trim()).filter(Boolean)
        : editingProject.gallery || [];

    const projectToSave: Project = {
      id: editingProject.id.trim().toLowerCase(),
      title: editingProject.title,
      category: editingProject.category || "Full Stack Development",
      tags: tagsArray.length > 0 ? tagsArray : ["TypeScript"],
      image: editingProject.image || "/projects/alamaari-interiors.png",
      gallery: galleryArray,
      description: editingProject.description || "Production full-stack implementation.",
      problem: editingProject.problem || "Engineering manual workflow bottlenecks.",
      solution: editingProject.solution || "Full-stack automated architecture.",
      architecture: editingProject.architecture || "Cloud Firestore + Next.js static hosting.",
      features: (editingProject.features || []).map((f) => f.trim()).filter(Boolean),
      techStack: tagsArray.length > 0 ? tagsArray : ["TypeScript"],
      challenges: editingProject.challenges || "",
      learningOutcomes: (editingProject.learningOutcomes || []).map((l) => l.trim()).filter(Boolean),
      githubUrl: editingProject.githubUrl || "",
      liveUrl: editingProject.liveUrl || "",
      futureScope: editingProject.futureScope || "",
      databaseSchema: editingProject.databaseSchema || "",
      flowDiagram: editingProject.flowDiagram || "",
      timeline: editingProject.timeline || "2026",
      sortOrder: editingProject.sortOrder ?? projects.length + 1,
    };

    try {
      await saveProject(projectToSave);
      setProjects((prev) => {
        const idx = prev.findIndex((p) => p.id === projectToSave.id);
        if (idx > -1) {
          const next = [...prev];
          next[idx] = projectToSave;
          return next;
        }
        return [...prev, projectToSave];
      });
      setEditingProject(null);
      showToast("Project synced to Cloud Firestore!", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to save project.", "error");
    }
  };

  const handleDeleteProject = (id: string) => {
    requestDelete(
      "Delete Project",
      "Delete this project from Cloud Firestore?",
      async () => {
        await deleteProject(id);
        setProjects((prev) => prev.filter((p) => p.id !== id));
      }
    );
  };

  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSkill?.name || !editingSkill?.category) {
      showToast("Skill Name and Category are required.", "error");
      return;
    }

    const generatedSlug =
      editingSkill.id ||
      `sk-${editingSkill.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")}`;

    const skillToSave: Skill = {
      id: generatedSlug,
      name: editingSkill.name,
      level: editingSkill.level ?? 85,
      status: editingSkill.status || "Production",
      years: editingSkill.years || "2 Years",
      category: editingSkill.category || "Languages",
      sortOrder: editingSkill.sortOrder ?? skills.length + 1,
    };

    try {
      await saveSkill(skillToSave);
      setSkills((prev) => {
        const idx = prev.findIndex((s) => s.id === skillToSave.id);
        if (idx > -1) {
          const next = [...prev];
          next[idx] = skillToSave;
          return next;
        }
        return [...prev, skillToSave];
      });
      setEditingSkill(null);
      showToast("Skill synced to Cloud Firestore!", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to save skill.", "error");
    }
  };

  const handleDeleteSkill = (id: string) => {
    requestDelete(
      "Delete Skill",
      "Delete this skill from Cloud Firestore?",
      async () => {
        await deleteSkill(id);
        setSkills((prev) => prev.filter((s) => s.id !== id));
      }
    );
  };

  const handleSaveCert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCert?.title || !editingCert?.issuer) {
      showToast("Certificate title and issuer are required.", "error");
      return;
    }
    const certToSave: Certificate = {
      id:
        editingCert.id ||
        `cert-${Date.now().toString(36)}`,
      title: editingCert.title,
      issuer: editingCert.issuer,
      date: editingCert.date || "2026",
      credentialId: editingCert.credentialId || "VERIFIED",
      downloadUrl: editingCert.downloadUrl || "",
      previewUrl: editingCert.previewUrl || "",
      verifyUrl: editingCert.verifyUrl || "",
      scoreOrLevel: editingCert.scoreOrLevel || "",
      sortOrder: editingCert.sortOrder ?? certs.length + 1,
    };

    try {
      await saveCertificate(certToSave);
      setCerts((prev) => {
        const idx = prev.findIndex((c) => c.id === certToSave.id);
        if (idx > -1) {
          const next = [...prev];
          next[idx] = certToSave;
          return next;
        }
        return [...prev, certToSave];
      });
      setEditingCert(null);
      showToast("Certificate synced to Cloud Firestore!", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to save certificate.", "error");
    }
  };

  const handleDeleteCert = (id: string) => {
    requestDelete(
      "Delete Certificate",
      "Delete this certificate from Cloud Firestore?",
      async () => {
        await deleteCertificate(id);
        setCerts((prev) => prev.filter((c) => c.id !== id));
      }
    );
  };

  const handleSaveEdu = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEdu?.degree || !editingEdu?.institution) {
      showToast("Degree and Institution are required.", "error");
      return;
    }

    const eduToSave: EducationItem = {
      id: editingEdu.id || `edu-${Date.now().toString(36)}`,
      degree: editingEdu.degree,
      institution: editingEdu.institution,
      location: editingEdu.location || "Tamil Nadu, India",
      duration: editingEdu.duration || "2024 - 2028",
      score: editingEdu.score || "7.57 CGPA",
      scoreLabel: editingEdu.scoreLabel || "Current Aggregate",
      coursework: editingEdu.coursework || "",
      achievements: editingEdu.achievements || "",
      sortOrder: editingEdu.sortOrder ?? edus.length + 1,
    };

    try {
      await saveEducation(eduToSave);
      setEdus((prev) => {
        const idx = prev.findIndex((ed) => ed.id === eduToSave.id);
        if (idx > -1) {
          const next = [...prev];
          next[idx] = eduToSave;
          return next;
        }
        return [...prev, eduToSave];
      });
      setEditingEdu(null);
      showToast("Education milestone synced to Cloud Firestore!", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to save education entry.", "error");
    }
  };

  const handleDeleteEdu = (id: string) => {
    requestDelete(
      "Delete Education Entry",
      "Delete this education entry from Cloud Firestore?",
      async () => {
        await deleteEducation(id);
        setEdus((prev) => prev.filter((ed) => ed.id !== id));
      }
    );
  };

  const handleSaveBio = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await saveBio(bioState);
      showToast("Bio saved to Cloud Firestore!", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to save bio.", "error");
    }
  };

  if (!authReady || adminStatus === "checking") {
    return <AdminSkeleton />;
  }

  if (!firebaseUser || adminStatus !== "authorized") {
    return (
      <div className="min-h-[75dvh] sm:min-h-[80vh] flex flex-col justify-center items-center px-3.5 sm:px-6 py-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-white/10 bg-slate-950/40 shadow-2xl backdrop-blur-md space-y-5 sm:space-y-6"
        >
          <div className="text-center space-y-2">
            <span className="p-2.5 sm:p-3 rounded-full bg-violet-600/10 border border-violet-500/20 text-violet-400 inline-block">
              <LayoutDashboard className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
            </span>
            <h1 className="text-xl sm:text-2xl font-black">Firebase Admin CMS</h1>
            <p className="text-xs text-white/75 font-light">
              Sign in with authorized Firebase Auth credentials to manage Firestore records.
            </p>
          </div>

          {firebaseUser && adminStatus === "denied" && (
            <div className="p-3 rounded-xl border border-red-500/30 bg-red-950/30 text-xs text-red-300 space-y-2">
              <p>
                Signed in as <strong>{firebaseUser.email}</strong> — blocked by server Firestore Security Rules.
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                className="px-3 py-1 rounded-full bg-red-600 hover:bg-red-500 text-white text-[11px] font-semibold cursor-pointer"
              >
                Sign out
              </button>
            </div>
          )}

          <button
            type="button"
            disabled={signingIn}
            onClick={handleGoogleSignIn}
            className="w-full py-2.5 rounded-full bg-white text-black hover:bg-white/90 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
          >
            Continue with Google
          </button>

          <div className="flex items-center gap-3 text-[10px] text-white/70">
            <div className="h-px flex-1 bg-white/10" />
            <span>or Firebase Email</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-email" className="text-xs font-semibold text-white/70">
                Admin Email
              </label>
              <input
                type="email"
                id="admin-email"
                name="admin-email"
                autoComplete="off"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Enter admin email..."
                className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-3.5 sm:px-4 py-2.5 text-sm sm:text-xs text-white placeholder-white/25 outline-none focus:border-violet-500 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pass" className="text-xs font-semibold text-white/70">
                Firebase Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="pass"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter password..."
                  className="w-full rounded-xl border border-white/10 bg-slate-900/40 pl-3.5 sm:pl-4 pr-11 py-2.5 text-sm sm:text-xs text-white outline-none focus:border-violet-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-white/55 hover:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <p role="alert" className="text-xs text-red-400 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                <span>{authError}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="w-full py-2.5 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-all shadow-lg shadow-violet-500/20 cursor-pointer disabled:opacity-50"
            >
              {signingIn ? "Authenticating..." : "Access Dashboard"}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-6 sm:space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-white/5 pb-4 sm:pb-6">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-black flex items-center gap-2">
            <LayoutDashboard className="w-6 h-6 sm:w-7 sm:h-7 text-violet-400" />
            Admin Dashboard
          </h1>
          <p className="text-[11px] sm:text-xs text-white/75 font-light">
            Connected to Cloud Firestore (ezhil-tech) · Signed in as {firebaseUser.email}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 sm:gap-3">
          <button
            onClick={handleSeedFirestore}
            disabled={seeding}
            className="px-3.5 sm:px-4 py-2 rounded-full bg-amber-950/20 hover:bg-amber-950/40 border border-amber-500/25 text-[11px] sm:text-xs font-semibold text-amber-400 flex items-center gap-1.5 sm:gap-2 transition-colors cursor-pointer w-fit disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${seeding ? "animate-spin" : ""}`} />
            Seed Curated Firestore
          </button>
          <button
            onClick={handleSignOut}
            className="px-3.5 sm:px-4 py-2 rounded-full bg-red-950/20 hover:bg-red-950/40 border border-red-500/25 text-[11px] sm:text-xs font-semibold text-red-400 flex items-center gap-1.5 sm:gap-2 transition-colors cursor-pointer w-fit"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout Console
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
        <div className="p-3.5 sm:p-5 rounded-2xl border border-white/10 bg-slate-950/40 shadow-md">
          <p className="text-[10px] text-white/75 font-semibold uppercase tracking-wider">Case Studies</p>
          <p className="text-xl sm:text-2xl font-black mt-1 text-violet-400">{projects.length}</p>
        </div>
        <div className="p-3.5 sm:p-5 rounded-2xl border border-white/10 bg-slate-950/40 shadow-md">
          <p className="text-[10px] text-white/75 font-semibold uppercase tracking-wider">Skill Items</p>
          <p className="text-xl sm:text-2xl font-black mt-1 text-cyan-400">{skills.length}</p>
        </div>
        <div className="p-3.5 sm:p-5 rounded-2xl border border-white/10 bg-slate-950/40 shadow-md">
          <p className="text-[10px] text-white/75 font-semibold uppercase tracking-wider">Certifications</p>
          <p className="text-xl sm:text-2xl font-black mt-1 text-amber-400">{certs.length}</p>
        </div>
        <div className="p-3.5 sm:p-5 rounded-2xl border border-white/10 bg-slate-950/40 shadow-md">
          <p className="text-[10px] text-white/75 font-semibold uppercase tracking-wider">Form Enquiries</p>
          <p className="text-xl sm:text-2xl font-black mt-1 text-emerald-400">{enquiries.length}</p>
        </div>
      </div>

      <div className="flex border-b border-white/5 pb-2 gap-2 sm:gap-4 overflow-x-auto no-scrollbar px-0.5">
        <button
          onClick={() => setActiveTab("messages")}
          className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 border-b-2 text-[11px] sm:text-xs font-semibold transition-all cursor-pointer uppercase tracking-wider whitespace-nowrap shrink-0 ${
            activeTab === "messages" ? "border-violet-500 text-white" : "border-transparent text-white/50 hover:text-white"
          }`}
        >
          <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          Messages ({enquiries.length})
        </button>
        <button
          onClick={() => setActiveTab("projects")}
          className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 border-b-2 text-[11px] sm:text-xs font-semibold transition-all cursor-pointer uppercase tracking-wider whitespace-nowrap shrink-0 ${
            activeTab === "projects" ? "border-violet-500 text-white" : "border-transparent text-white/50 hover:text-white"
          }`}
        >
          <Database className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          Projects ({projects.length})
        </button>
        <button
          onClick={() => setActiveTab("skills")}
          className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 border-b-2 text-[11px] sm:text-xs font-semibold transition-all cursor-pointer uppercase tracking-wider whitespace-nowrap shrink-0 ${
            activeTab === "skills" ? "border-violet-500 text-white" : "border-transparent text-white/50 hover:text-white"
          }`}
        >
          <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          Skills ({skills.length})
        </button>
        <button
          onClick={() => setActiveTab("certs")}
          className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 border-b-2 text-[11px] sm:text-xs font-semibold transition-all cursor-pointer uppercase tracking-wider whitespace-nowrap shrink-0 ${
            activeTab === "certs" ? "border-violet-500 text-white" : "border-transparent text-white/50 hover:text-white"
          }`}
        >
          <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          Certificates ({certs.length})
        </button>
        <button
          onClick={() => setActiveTab("bio")}
          className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 border-b-2 text-[11px] sm:text-xs font-semibold transition-all cursor-pointer uppercase tracking-wider whitespace-nowrap shrink-0 ${
            activeTab === "bio" ? "border-violet-500 text-white" : "border-transparent text-white/50 hover:text-white"
          }`}
        >
          <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          Bio &amp; Education
        </button>
      </div>

      <div className="min-h-[300px]">
        {activeTab === "messages" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Client &amp; Recruiter Messages</h2>
              {enquiries.length > 0 && (
                <button
                  onClick={exportMessages}
                  className="px-4 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export JSON
                </button>
              )}
            </div>

            {enquiries.length === 0 ? (
              <div className="py-16 text-center text-sm text-white/40 border border-dashed border-white/10 rounded-2xl">
                No enquiries stored in Cloud Firestore yet.
              </div>
            ) : (
              <div className="space-y-4">
                {enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="p-5 rounded-2xl border border-white/10 bg-slate-950/40 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5">
                      <div>
                        <h4 className="text-sm font-bold text-white">{enq.name}</h4>
                        <p className="text-[11px] text-white/50 font-light mt-0.5">
                          {enq.email} | {enq.phone || "No phone"}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <span className="text-[9px] font-semibold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40 uppercase tracking-widest">
                            Contact: {enq.method}
                          </span>
                          <p className="text-[9px] text-white/35 font-light mt-1">
                            {new Date(enq.createdAt).toLocaleString()}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleAiDraftReply(enq)}
                          disabled={aiReplyingId === enq.id}
                          className="px-2.5 py-1.5 rounded-lg bg-violet-600/20 hover:bg-violet-600/35 border border-violet-500/30 text-[11px] font-semibold text-violet-300 flex items-center gap-1 cursor-pointer disabled:opacity-50"
                        >
                          <Sparkles className="w-3 h-3" />
                          {aiReplyingId === enq.id ? "Drafting..." : "AI Reply"}
                        </button>
                        <button
                          onClick={() => handleDeleteEnquiry(enq.id)}
                          aria-label="Delete enquiry"
                          className="p-2 rounded-lg bg-white/5 hover:bg-red-950/40 border border-white/10 text-red-400 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-white">Subject: {enq.subject}</p>
                      <p className="text-xs text-white/70 leading-relaxed font-light whitespace-pre-wrap bg-white/[0.01] p-3 rounded-lg border border-white/5">
                        {enq.message}
                      </p>
                      {replyDrafts[enq.id] && (
                        <div className="mt-2 p-3 rounded-xl border border-violet-500/25 bg-violet-950/15 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-violet-300 flex items-center gap-1">
                              <Sparkles className="w-3 h-3" />
                              Gemini Reply Draft: {replyDrafts[enq.id].subject}
                            </span>
                            <a
                              href={`mailto:${enq.email}?subject=${encodeURIComponent(replyDrafts[enq.id].subject)}&body=${encodeURIComponent(replyDrafts[enq.id].replyDraft)}`}
                              className="text-[11px] font-semibold text-cyan-300 hover:underline"
                            >
                              Open in Email
                            </a>
                          </div>
                          <p className="text-xs text-white/80 whitespace-pre-wrap">{replyDrafts[enq.id].replyDraft}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "projects" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-white">Manage Case Studies</h2>
              {!editingProject && (
                <button
                  onClick={() =>
                    setEditingProject({
                      id: "",
                      title: "",
                      tags: [],
                      gallery: [],
                      features: [],
                      learningOutcomes: [],
                    })
                  }
                  className="px-4 py-1.5 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  New Project
                </button>
              )}
            </div>

            {editingProject ? (
              <form onSubmit={handleSaveProject} className="p-6 rounded-2xl border border-violet-500/20 bg-slate-950/60 space-y-4">
                <h3 className="text-sm font-bold text-violet-400 border-b border-white/5 pb-2 flex justify-between items-center">
                  <span>{editingProject.id ? `Edit: ${editingProject.title}` : "New Project Details"}</span>
                  <button type="button" onClick={() => setEditingProject(null)} className="text-white/40 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </h3>

                <div className="p-3 rounded-xl border border-violet-500/20 bg-violet-950/15 space-y-2">
                  <label className="text-[10px] font-bold text-violet-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Gemini Case-Study Copilot (Optional)
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={aiNotes}
                      onChange={(e) => setAiNotes(e.target.value)}
                      placeholder="Paste short build notes (e.g. 'Next.js 16 inventory tracker using Firestore transactions + Stripe webhooks')..."
                      className="flex-1 rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                    <button
                      type="button"
                      onClick={handleAiDraftProject}
                      disabled={aiDraftingProject}
                      className="px-4 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center justify-center gap-1.5 cursor-pointer shrink-0 disabled:opacity-50"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      {aiDraftingProject ? "Drafting..." : "Draft Fields"}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Project Slug ID *</label>
                    <input
                      type="text"
                      required
                      value={editingProject.id || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, id: e.target.value })}
                      placeholder="my-project-slug"
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Project Title *</label>
                    <input
                      type="text"
                      required
                      value={editingProject.title || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Category</label>
                    <input
                      type="text"
                      value={editingProject.category || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                      placeholder="Full Stack Development"
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Timeline</label>
                    <input
                      type="text"
                      value={editingProject.timeline || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, timeline: e.target.value })}
                      placeholder="Oct - Nov 2026"
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Tech Stack (comma separated)</label>
                    <input
                      type="text"
                      value={
                        typeof editingProject.tags === "string"
                          ? editingProject.tags
                          : (editingProject.tags || []).join(", ")
                      }
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          tags: e.target.value as unknown as string[],
                        })
                      }
                      placeholder="React, Next.js, Firebase"
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Cover Image Path / URL</label>
                    <input
                      type="text"
                      value={editingProject.image || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, image: e.target.value })}
                      placeholder="/projects/alamaari-interiors.png"
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Live URL</label>
                    <input
                      type="text"
                      value={editingProject.liveUrl || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, liveUrl: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">GitHub URL</label>
                    <input
                      type="text"
                      value={editingProject.githubUrl || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-white/60">Description *</label>
                  <textarea
                    required
                    rows={3}
                    value={editingProject.description || ""}
                    onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                    className="w-full rounded-lg border border-white/10 bg-slate-900 p-3 text-xs text-white outline-none focus:border-violet-500 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Problem Statement</label>
                    <textarea
                      rows={2}
                      value={editingProject.problem || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, problem: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 p-3 text-xs text-white outline-none focus:border-violet-500 resize-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Engineering Solution</label>
                    <textarea
                      rows={2}
                      value={editingProject.solution || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, solution: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 p-3 text-xs text-white outline-none focus:border-violet-500 resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Save Project to Firestore
                </button>
              </form>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {projects.map((proj) => (
                  <div key={proj.id} className="p-4 rounded-xl border border-white/10 bg-slate-950/40 flex justify-between items-center gap-4">
                    <div>
                      <h4 className="text-sm font-bold text-white">{proj.title}</h4>
                      <p className="text-[10px] text-white/50 uppercase tracking-widest mt-1">{proj.category}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingProject(proj)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-cyan-400 cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteProject(proj.id)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-red-400 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "skills" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-white">Manage Technical Skills</h2>
              {!editingSkill && (
                <button
                  onClick={() =>
                    setEditingSkill({
                      name: "",
                      level: 85,
                      status: "Production",
                      years: "2 Years",
                      category: "Languages",
                    })
                  }
                  className="px-4 py-1.5 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  New Skill
                </button>
              )}
            </div>

            {editingSkill ? (
              <form onSubmit={handleSaveSkill} className="p-6 rounded-2xl border border-violet-500/20 bg-slate-950/60 space-y-4">
                <h3 className="text-sm font-bold text-violet-400 border-b border-white/5 pb-2 flex justify-between items-center">
                  <span>{editingSkill.id ? `Edit: ${editingSkill.name}` : "New Skill Entry"}</span>
                  <button type="button" onClick={() => setEditingSkill(null)} className="text-white/40 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Skill Name *</label>
                    <input
                      type="text"
                      required
                      value={editingSkill.name || ""}
                      onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Category *</label>
                    <select
                      value={editingSkill.category || "Languages"}
                      onChange={(e) => setEditingSkill({ ...editingSkill, category: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    >
                      {SKILL_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Level (1-100) *</label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={100}
                      value={editingSkill.level ?? 85}
                      onChange={(e) =>
                        setEditingSkill({ ...editingSkill, level: parseInt(e.target.value, 10) || 85 })
                      }
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Status Tag</label>
                    <input
                      type="text"
                      value={editingSkill.status || ""}
                      onChange={(e) => setEditingSkill({ ...editingSkill, status: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Experience</label>
                    <input
                      type="text"
                      value={editingSkill.years || ""}
                      onChange={(e) => setEditingSkill({ ...editingSkill, years: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Save Skill to Firestore
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                {Array.from(new Set(skills.map((s) => s.category))).map((cat) => (
                  <div key={cat} className="space-y-2">
                    <h3 className="text-xs uppercase font-bold tracking-widest text-violet-400 border-b border-white/5 pb-1">
                      {cat}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {skills
                        .filter((s) => s.category === cat)
                        .map((sk) => (
                          <div key={sk.id} className="p-3 rounded-xl border border-white/10 bg-slate-950/40 flex justify-between items-center gap-2">
                            <div>
                              <h4 className="text-xs font-bold text-white">{sk.name}</h4>
                              <p className="text-[9px] text-white/40">
                                {sk.level}% · {sk.status} ({sk.years})
                              </p>
                            </div>
                            <div className="flex gap-1">
                              <button
                                onClick={() => setEditingSkill(sk)}
                                className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-cyan-400 cursor-pointer"
                              >
                                <Edit2 className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => handleDeleteSkill(sk.id)}
                                className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-red-400 cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "certs" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-white">Manage Major Certifications</h2>
              {!editingCert && (
                <button
                  onClick={() => setEditingCert({ title: "", issuer: "", date: "2026", credentialId: "" })}
                  className="px-4 py-1.5 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  New Certificate
                </button>
              )}
            </div>

            {editingCert ? (
              <form onSubmit={handleSaveCert} className="p-6 rounded-2xl border border-violet-500/20 bg-slate-950/60 space-y-4">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <h3 className="text-sm font-bold text-violet-400">
                    {editingCert.id ? `Edit: ${editingCert.title}` : "Add Verified Certificate"}
                  </h3>
                  <button type="button" onClick={() => setEditingCert(null)} className="text-white/40 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Title *</label>
                    <input
                      type="text"
                      required
                      value={editingCert.title || ""}
                      onChange={(e) => setEditingCert({ ...editingCert, title: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Issuer *</label>
                    <input
                      type="text"
                      required
                      value={editingCert.issuer || ""}
                      onChange={(e) => setEditingCert({ ...editingCert, issuer: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Date</label>
                    <input
                      type="text"
                      value={editingCert.date || ""}
                      onChange={(e) => setEditingCert({ ...editingCert, date: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Credential ID</label>
                    <input
                      type="text"
                      value={editingCert.credentialId || ""}
                      onChange={(e) => setEditingCert({ ...editingCert, credentialId: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Preview Image / Path</label>
                    <input
                      type="text"
                      value={editingCert.previewUrl || ""}
                      onChange={(e) => setEditingCert({ ...editingCert, previewUrl: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Download / PDF URL</label>
                    <input
                      type="text"
                      value={editingCert.downloadUrl || ""}
                      onChange={(e) => setEditingCert({ ...editingCert, downloadUrl: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Save Certificate
                </button>
              </form>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {certs.map((c) => (
                  <div key={c.id} className="p-4 rounded-xl border border-white/10 bg-slate-950/40 flex justify-between items-center gap-4">
                    <div>
                      <h4 className="text-xs font-bold text-white">{c.title}</h4>
                      <p className="text-[10px] text-white/40 mt-1">
                        {c.issuer} · {c.date}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingCert(c)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-cyan-400 cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteCert(c.id)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-red-400 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "bio" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <User className="w-5 h-5 text-violet-400" />
                Profile Biography Settings
              </h2>
              <form onSubmit={handleSaveBio} className="p-5 rounded-2xl border border-white/10 bg-slate-950/40 space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-white/60">Career Objective</label>
                  <textarea
                    rows={4}
                    value={bioState.objective}
                    onChange={(e) => setBioState({ ...bioState, objective: e.target.value })}
                    className="w-full rounded-lg border border-white/10 bg-slate-900 p-3 text-xs text-white outline-none focus:border-violet-500 resize-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-white/60">Biography Statement</label>
                  <textarea
                    rows={6}
                    value={bioState.biography}
                    onChange={(e) => setBioState({ ...bioState, biography: e.target.value })}
                    className="w-full rounded-lg border border-white/10 bg-slate-900 p-3 text-xs text-white outline-none focus:border-violet-500 resize-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-white/60">Current CGPA Score</label>
                  <input
                    type="text"
                    value={bioState.gpaValue}
                    onChange={(e) => setBioState({ ...bioState, gpaValue: e.target.value })}
                    className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Save Biography to Firestore
                </button>
              </form>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-cyan-400" />
                  Education Timelines
                </h2>
                {!editingEdu && (
                  <button
                    onClick={() =>
                      setEditingEdu({
                        degree: "",
                        institution: "",
                        duration: "2024 - 2028",
                        score: "7.57 CGPA",
                        scoreLabel: "Current Aggregate",
                      })
                    }
                    className="px-3 py-1 rounded-full bg-cyan-600 hover:bg-cyan-500 text-[10px] font-semibold text-white flex items-center gap-0.5 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    New Entry
                  </button>
                )}
              </div>

              {editingEdu ? (
                <form onSubmit={handleSaveEdu} className="p-5 rounded-2xl border border-cyan-500/20 bg-slate-950/60 space-y-4">
                  <h3 className="text-xs font-bold text-cyan-400 border-b border-white/5 pb-2 flex justify-between items-center">
                    <span>{editingEdu.id ? `Edit: ${editingEdu.institution}` : "New Academic Record"}</span>
                    <button type="button" onClick={() => setEditingEdu(null)} className="text-white/40 hover:text-white">
                      <X className="w-4 h-4" />
                    </button>
                  </h3>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Degree Name *</label>
                    <input
                      type="text"
                      required
                      value={editingEdu.degree || ""}
                      onChange={(e) => setEditingEdu({ ...editingEdu, degree: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Institution *</label>
                    <input
                      type="text"
                      required
                      value={editingEdu.institution || ""}
                      onChange={(e) => setEditingEdu({ ...editingEdu, institution: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/60">Location</label>
                      <input
                        type="text"
                        value={editingEdu.location || ""}
                        onChange={(e) => setEditingEdu({ ...editingEdu, location: e.target.value })}
                        className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/60">Duration</label>
                      <input
                        type="text"
                        value={editingEdu.duration || ""}
                        onChange={(e) => setEditingEdu({ ...editingEdu, duration: e.target.value })}
                        className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/60">Score</label>
                      <input
                        type="text"
                        value={editingEdu.score || ""}
                        onChange={(e) => setEditingEdu({ ...editingEdu, score: e.target.value })}
                        className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/60">Score Label</label>
                      <input
                        type="text"
                        value={editingEdu.scoreLabel || ""}
                        onChange={(e) => setEditingEdu({ ...editingEdu, scoreLabel: e.target.value })}
                        className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Coursework (comma separated)</label>
                    <input
                      type="text"
                      value={editingEdu.coursework || ""}
                      onChange={(e) => setEditingEdu({ ...editingEdu, coursework: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Achievements</label>
                    <textarea
                      rows={2}
                      value={editingEdu.achievements || ""}
                      onChange={(e) => setEditingEdu({ ...editingEdu, achievements: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 p-3 text-xs text-white resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-cyan-600 hover:bg-cyan-500 text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    Save Academic Entry
                  </button>
                </form>
              ) : (
                <div className="space-y-3">
                  {edus.map((ed) => (
                    <div key={ed.id} className="p-4 rounded-xl border border-white/10 bg-slate-950/40 flex justify-between items-center gap-4">
                      <div>
                        <h4 className="text-xs font-bold text-white">{ed.degree}</h4>
                        <p className="text-[9px] text-white/40 mt-1">
                          {ed.institution} ({ed.duration})
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditingEdu(ed)}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-cyan-400 cursor-pointer"
                        >
                          <Edit2 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleDeleteEdu(ed.id)}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-red-400 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={pendingConfirm !== null}
        title={pendingConfirm?.title ?? ""}
        description={pendingConfirm?.description ?? ""}
        confirmLabel={pendingConfirm?.confirmLabel}
        variant={pendingConfirm?.variant ?? "danger"}
        onConfirm={() => pendingConfirm?.onConfirm()}
        onCancel={() => setPendingConfirm(null)}
      />
    </div>
  );
}
