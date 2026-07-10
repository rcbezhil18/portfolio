"use client";

import { useEffect, useState } from "react";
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
  GraduationCap
} from "lucide-react";
import {
  getEnquiries,
  getProjects,
  getSkills,
  getEducation,
  getBio,
  saveProject,
  deleteProject,
  saveSkill,
  deleteSkill,
  saveEducation,
  deleteEducation,
  saveBio,
  Enquiry,
  Project,
  Skill,
  EducationItem,
  BioData
} from "@/lib/supabase";
import confetti from "canvas-confetti";

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [edus, setEdus] = useState<EducationItem[]>([]);
  const [bioState, setBioState] = useState<BioData>({ objective: "", biography: "", gpaValue: "7.5" });

  const [stats, setStats] = useState({
    visitors: 4820,
    projectsCount: 0,
    skillsCount: 0,
    messagesCount: 0
  });

  const [activeTab, setActiveTab] = useState<"messages" | "projects" | "skills" | "bio">("messages");

  // CMS Edit States
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [editingSkill, setEditingSkill] = useState<Partial<Skill> | null>(null);
  const [editingEdu, setEditingEdu] = useState<Partial<EducationItem> | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      const fetchData = async () => {
        const enqs = await getEnquiries();
        const projs = await getProjects();
        const sks = await getSkills();
        const edList = await getEducation();
        const bioData = await getBio();

        setEnquiries(enqs);
        setProjects(projs);
        setSkills(sks);
        setEdus(edList);
        setBioState(bioData);

        setStats({
          visitors: 4820 + enqs.length * 15,
          projectsCount: projs.length,
          skillsCount: sks.length,
          messagesCount: enqs.length
        });
      };
      fetchData();
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin" || password === "demo") {
      setIsAuthenticated(true);
      setError(false);
      triggerCelebration();
    } else {
      setError(true);
    }
  };

  const triggerCelebration = () => {
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0 }
    });
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 1 }
    });
  };

  const exportMessages = () => {
    if (enquiries.length === 0) return;
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(enquiries, null, 2)
    )}`;
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", jsonString);
    downloadAnchor.setAttribute("download", `ezhilarasan_enquiries_${new Date().toISOString().split("T")[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleResetData = () => {
    if (confirm("Reset all local database tables to original resume settings? This will restore original project image URLs.")) {
      localStorage.removeItem("projects");
      localStorage.removeItem("skills");
      localStorage.removeItem("education");
      localStorage.removeItem("bio");
      window.location.reload();
    }
  };

  // --- CRUD HANDLERS ---

  // Projects CRUD
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject?.id || !editingProject?.title) {
      alert("ID and Title are required.");
      return;
    }

    const tagsArray = typeof editingProject.tags === "string"
      ? (editingProject.tags as string).split(",").map((t) => t.trim()).filter(Boolean)
      : (editingProject.tags || []);

    const galleryArray = typeof editingProject.gallery === "string"
      ? (editingProject.gallery as string).split(",").map((g) => g.trim()).filter(Boolean)
      : (editingProject.gallery || []);

    const projectToSave: Project = {
      id: editingProject.id,
      title: editingProject.title,
      category: editingProject.category || "Full Stack Development",
      tags: tagsArray,
      image: editingProject.image || "",
      gallery: galleryArray,
      description: editingProject.description || "",
      problem: editingProject.problem || "",
      solution: editingProject.solution || "",
      architecture: editingProject.architecture || "",
      features: editingProject.features || [],
      techStack: tagsArray,
      challenges: editingProject.challenges || "",
      learningOutcomes: editingProject.learningOutcomes || [],
      githubUrl: editingProject.githubUrl || "",
      liveUrl: editingProject.liveUrl || "",
      futureScope: editingProject.futureScope || "",
      databaseSchema: editingProject.databaseSchema || "",
      flowDiagram: editingProject.flowDiagram || "",
      timeline: editingProject.timeline || "3 Months"
    };

    const success = await saveProject(projectToSave);
    if (success) {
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
      alert("Project saved successfully!");
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      const success = await deleteProject(id);
      if (success) {
        setProjects((prev) => prev.filter((p) => p.id !== id));
        alert("Project deleted successfully.");
      }
    }
  };

  // Skills CRUD
  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSkill?.name || !editingSkill?.category) {
      alert("Name and Category are required.");
      return;
    }

    const skillToSave: Skill = {
      id: editingSkill.id || `s-${Math.random().toString(36).substring(2, 9)}`,
      name: editingSkill.name,
      level: editingSkill.level ?? 80,
      status: editingSkill.status || "Proficient",
      years: editingSkill.years || "2 Years",
      category: editingSkill.category || "Languages"
    };

    const success = await saveSkill(skillToSave);
    if (success) {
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
      alert("Skill saved successfully!");
    }
  };

  const handleDeleteSkill = async (id: string) => {
    if (confirm("Are you sure you want to delete this skill?")) {
      const success = await deleteSkill(id);
      if (success) {
        setSkills((prev) => prev.filter((s) => s.id !== id));
        alert("Skill deleted successfully.");
      }
    }
  };

  // Education CRUD
  const handleSaveEdu = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEdu?.degree || !editingEdu?.institution) {
      alert("Degree and Institution are required.");
      return;
    }

    const eduToSave: EducationItem = {
      id: editingEdu.id || `edu-${Math.random().toString(36).substring(2, 9)}`,
      degree: editingEdu.degree,
      institution: editingEdu.institution,
      location: editingEdu.location || "Tamil Nadu, India",
      duration: editingEdu.duration || "2024 - Present",
      score: editingEdu.score || "75%",
      scoreLabel: editingEdu.scoreLabel || "Current Aggregate",
      coursework: editingEdu.coursework || "",
      achievements: editingEdu.achievements || ""
    };

    const success = await saveEducation(eduToSave);
    if (success) {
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
      alert("Education milestone saved successfully!");
    }
  };

  const handleDeleteEdu = async (id: string) => {
    if (confirm("Are you sure you want to delete this education entry?")) {
      const success = await deleteEducation(id);
      if (success) {
        setEdus((prev) => prev.filter((ed) => ed.id !== id));
        alert("Education entry deleted.");
      }
    }
  };

  // Biography Save
  const handleSaveBio = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await saveBio(bioState);
    if (success) {
      alert("Objective and biography parameters saved!");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex flex-col justify-center items-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm p-6 sm:p-8 rounded-3xl border border-white/10 bg-slate-950/40 shadow-2xl backdrop-blur-md space-y-6"
        >
          <div className="text-center space-y-2">
            <span className="p-3 rounded-full bg-violet-600/10 border border-violet-500/20 text-violet-400 inline-block">
              <LayoutDashboard className="w-6 h-6 animate-pulse" />
            </span>
            <h1 className="text-2xl font-black">Admin Panel</h1>
            <p className="text-xs text-white/50 font-light">
              Evaluate dashboard logs. Enter password <code className="text-violet-300 bg-white/5 px-1 py-0.5 rounded font-mono">admin</code> or <code className="text-violet-300 bg-white/5 px-1 py-0.5 rounded font-mono">demo</code>.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="pass" className="text-xs font-semibold text-white/70">Console Password</label>
              <input
                type="password"
                id="pass"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password..."
                className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-2.5 text-xs text-white outline-none focus:border-violet-500 transition-colors"
                autoFocus
              />
            </div>
            {error && (
              <p className="text-xs text-red-400 flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5" />
                Invalid code credential. Use &apos;admin&apos; or &apos;demo&apos;.
              </p>
            )}
            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-all shadow-lg shadow-violet-500/20 cursor-pointer"
            >
              Access Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-black flex items-center gap-2">
            <LayoutDashboard className="w-7 h-7 text-violet-400" />
            Admin Dashboard
          </h1>
          <p className="text-xs text-white/50 font-light">
            Review live metrics, site inquiries, and manage database resources.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleResetData}
            className="px-4 py-2 rounded-full bg-amber-950/20 hover:bg-amber-950/40 border border-amber-500/25 text-xs font-semibold text-amber-400 flex items-center gap-2 transition-colors cursor-pointer w-fit"
          >
            Reset Local Data
          </button>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="px-4 py-2 rounded-full bg-red-950/20 hover:bg-red-950/40 border border-red-500/25 text-xs font-semibold text-red-400 flex items-center gap-2 transition-colors cursor-pointer w-fit"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout Console
          </button>
        </div>
      </div>

      {/* Analytics Cards row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="p-5 rounded-2xl border border-white/10 bg-slate-950/40 shadow-md">
          <p className="text-[10px] text-white/40 font-semibold uppercase tracking-wider">Total Visitors</p>
          <p className="text-2xl font-black mt-1 text-white">{stats.visitors}</p>
        </div>
        <div className="p-5 rounded-2xl border border-white/10 bg-slate-950/40 shadow-md">
          <p className="text-[10px] text-white/40 font-semibold uppercase tracking-wider">Case Studies</p>
          <p className="text-2xl font-black mt-1 text-violet-400">{stats.projectsCount}</p>
        </div>
        <div className="p-5 rounded-2xl border border-white/10 bg-slate-950/40 shadow-md">
          <p className="text-[10px] text-white/40 font-semibold uppercase tracking-wider">Skill Items</p>
          <p className="text-2xl font-black mt-1 text-cyan-400">{stats.skillsCount}</p>
        </div>
        <div className="p-5 rounded-2xl border border-white/10 bg-slate-950/40 shadow-md">
          <p className="text-[10px] text-white/40 font-semibold uppercase tracking-wider">Form Enquiries</p>
          <p className="text-2xl font-black mt-1 text-emerald-400">{stats.messagesCount}</p>
        </div>
      </div>

      {/* Navigation tabs */}
      <div className="flex border-b border-white/5 pb-2 gap-4 overflow-x-auto no-scrollbar">
        <button
          onClick={() => { setActiveTab("messages"); setEditingProject(null); setEditingSkill(null); setEditingEdu(null); }}
          className={`flex items-center gap-2 px-4 py-2 border-b-2 text-xs font-semibold transition-all cursor-pointer uppercase tracking-wider ${
            activeTab === "messages" ? "border-violet-500 text-white" : "border-transparent text-white/50 hover:text-white"
          }`}
        >
          <Mail className="w-4 h-4" />
          Messages ({enquiries.length})
        </button>
        <button
          onClick={() => { setActiveTab("projects"); setEditingSkill(null); setEditingEdu(null); }}
          className={`flex items-center gap-2 px-4 py-2 border-b-2 text-xs font-semibold transition-all cursor-pointer uppercase tracking-wider ${
            activeTab === "projects" ? "border-violet-500 text-white" : "border-transparent text-white/50 hover:text-white"
          }`}
        >
          <Database className="w-4 h-4" />
          Projects ({projects.length})
        </button>
        <button
          onClick={() => { setActiveTab("skills"); setEditingProject(null); setEditingEdu(null); }}
          className={`flex items-center gap-2 px-4 py-2 border-b-2 text-xs font-semibold transition-all cursor-pointer uppercase tracking-wider ${
            activeTab === "skills" ? "border-violet-500 text-white" : "border-transparent text-white/50 hover:text-white"
          }`}
        >
          <FileText className="w-4 h-4" />
          Skills ({skills.length})
        </button>
        <button
          onClick={() => { setActiveTab("bio"); setEditingProject(null); setEditingSkill(null); setEditingEdu(null); }}
          className={`flex items-center gap-2 px-4 py-2 border-b-2 text-xs font-semibold transition-all cursor-pointer uppercase tracking-wider ${
            activeTab === "bio" ? "border-violet-500 text-white" : "border-transparent text-white/50 hover:text-white"
          }`}
        >
          <User className="w-4 h-4" />
          Bio & Education
        </button>
      </div>

      {/* Tab panel contents */}
      <div className="min-h-[300px]">
        {activeTab === "messages" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Client & Recruiter Messages</h2>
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
                No contact form submissions received yet. Fill the form on the Contact page to view records here!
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
                        <p className="text-[11px] text-white/50 font-light mt-0.5">{enq.email} | {enq.phone || "No phone"}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] font-semibold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40 uppercase tracking-widest">
                          Contact: {enq.method}
                        </span>
                        <p className="text-[9px] text-white/35 font-light mt-1">
                          {new Date(enq.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-white">Subject: {enq.subject}</p>
                      <p className="text-xs text-white/70 leading-relaxed font-light whitespace-pre-wrap bg-white/[0.01] p-3 rounded-lg border border-white/5">
                        {enq.message}
                      </p>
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
                  onClick={() => setEditingProject({ id: "", title: "", tags: [], gallery: [], features: [], learningOutcomes: [] })}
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Project ID * (e.g. custom-id)</label>
                    <input
                      type="text"
                      required
                      disabled={!!editingProject.timeline && editingProject.id !== ""}
                      value={editingProject.id || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, id: e.target.value })}
                      placeholder="exam-seat-allocation"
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
                      placeholder="Exam Seating Allocation System"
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
                      placeholder="3 Months"
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Tech Stack (comma separated)</label>
                    <input
                      type="text"
                      value={typeof editingProject.tags === "string" ? editingProject.tags : (editingProject.tags || []).join(", ")}
                      onChange={(e) => setEditingProject({ ...editingProject, tags: e.target.value as any })}
                      placeholder="React, Node.js, MySQL"
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">GitHub URL</label>
                    <input
                      type="text"
                      value={editingProject.githubUrl || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                      placeholder="https://github.com/rcbezhil18/..."
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Live URL</label>
                    <input
                      type="text"
                      value={editingProject.liveUrl || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, liveUrl: e.target.value })}
                      placeholder="https://example.com"
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Cover Image URL</label>
                    <input
                      type="text"
                      value={editingProject.image || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, image: e.target.value })}
                      placeholder="https://images.unsplash.com/photo-..."
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Project Gallery (comma-separated URLs)</label>
                    <input
                      type="text"
                      value={typeof editingProject.gallery === "string" ? editingProject.gallery : (editingProject.gallery || []).join(", ")}
                      onChange={(e) => setEditingProject({ ...editingProject, gallery: e.target.value as any })}
                      placeholder="https://images.unsplash.com/photo-1, https://images.unsplash.com/photo-2"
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
                    placeholder="Short description of the case study..."
                    className="w-full rounded-lg border border-white/10 bg-slate-900 p-3 text-xs text-white outline-none focus:border-violet-500 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">The Problem</label>
                    <textarea
                      rows={2}
                      value={editingProject.problem || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, problem: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 p-3 text-xs text-white outline-none focus:border-violet-500 resize-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">The Solution</label>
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
                  className="px-6 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer shadow-lg shadow-violet-500/20"
                >
                  <Save className="w-4 h-4" />
                  Save Project Case Study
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
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-cyan-400 transition-colors"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteProject(proj.id)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-red-400 transition-colors"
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
              <h2 className="text-lg font-bold text-white">Manage Capabilities (Skills)</h2>
              {!editingSkill && (
                <button
                  onClick={() => setEditingSkill({ name: "", level: 80, status: "Proficient", years: "2 Years", category: "Languages" })}
                  className="px-4 py-1.5 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center gap-1 transition-colors cursor-pointer"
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
                      placeholder="e.g. Java, SQL"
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
                      <option value="Languages">Languages</option>
                      <option value="Networking & Security">Networking & Security</option>
                      <option value="Tools & Platforms">Tools & Platforms</option>
                      <option value="Concepts">Concepts</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Level (0-100%) *</label>
                    <input
                      type="number"
                      required
                      min={0}
                      max={100}
                      value={editingSkill.level ?? 80}
                      onChange={(e) => setEditingSkill({ ...editingSkill, level: parseInt(e.target.value) })}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Status Tag</label>
                    <input
                      type="text"
                      value={editingSkill.status || ""}
                      onChange={(e) => setEditingSkill({ ...editingSkill, status: e.target.value })}
                      placeholder="Expert, Proficient..."
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Duration (Years)</label>
                    <input
                      type="text"
                      value={editingSkill.years || ""}
                      onChange={(e) => setEditingSkill({ ...editingSkill, years: e.target.value })}
                      placeholder="2 Years"
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer shadow-lg shadow-violet-500/20"
                >
                  <Save className="w-4 h-4" />
                  Save Skill Item
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                {["Languages", "Networking & Security", "Tools & Platforms", "Concepts"].map((cat) => {
                  const items = skills.filter((s) => s.category === cat);
                  if (items.length === 0) return null;
                  return (
                    <div key={cat} className="space-y-2">
                      <h3 className="text-xs uppercase font-bold tracking-widest text-violet-400 border-b border-white/5 pb-1">
                        {cat}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        {items.map((sk) => (
                          <div key={sk.id} className="p-3 rounded-xl border border-white/10 bg-slate-950/40 flex justify-between items-center gap-2">
                            <div>
                              <h4 className="text-xs font-bold text-white">{sk.name}</h4>
                              <p className="text-[9px] text-white/40">{sk.level}% | {sk.status} ({sk.years})</p>
                            </div>
                            <div className="flex gap-1">
                              <button
                                onClick={() => setEditingSkill(sk)}
                                className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-cyan-400 transition-colors"
                              >
                                <Edit2 className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => handleDeleteSkill(sk.id)}
                                className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-red-400 transition-colors"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === "bio" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Bio configuration */}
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
                  className="px-6 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer shadow-lg shadow-violet-500/20"
                >
                  <Save className="w-4 h-4" />
                  Save Biography Info
                </button>
              </form>
            </div>

            {/* Education milestones CMS */}
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-cyan-400" />
                  Education Timelines
                </h2>
                {!editingEdu && (
                  <button
                    onClick={() => setEditingEdu({ degree: "", institution: "", duration: "2024 - Present", score: "75%", scoreLabel: "Current Aggregate" })}
                    className="px-3 py-1 rounded-full bg-cyan-600 hover:bg-cyan-500 text-[10px] font-semibold text-white flex items-center gap-0.5 transition-colors cursor-pointer"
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
                    <label className="text-[10px] font-bold text-white/60">Degree / Certificate Name *</label>
                    <input
                      type="text"
                      required
                      value={editingEdu.degree || ""}
                      onChange={(e) => setEditingEdu({ ...editingEdu, degree: e.target.value })}
                      placeholder="Bachelor of Engineering in CSE"
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Institution Name *</label>
                    <input
                      type="text"
                      required
                      value={editingEdu.institution || ""}
                      onChange={(e) => setEditingEdu({ ...editingEdu, institution: e.target.value })}
                      placeholder="Ramco Institute of Technology"
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/60">Location</label>
                      <input
                        type="text"
                        value={editingEdu.location || ""}
                        onChange={(e) => setEditingEdu({ ...editingEdu, location: e.target.value })}
                        placeholder="Tamil Nadu, India"
                        className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/60">Duration</label>
                      <input
                        type="text"
                        value={editingEdu.duration || ""}
                        onChange={(e) => setEditingEdu({ ...editingEdu, duration: e.target.value })}
                        placeholder="Aug. 2024 - Present"
                        className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/60">Aggregate Score</label>
                      <input
                        type="text"
                        value={editingEdu.score || ""}
                        onChange={(e) => setEditingEdu({ ...editingEdu, score: e.target.value })}
                        placeholder="75% / 7.5 CGPA"
                        className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/60">Score Label</label>
                      <input
                        type="text"
                        value={editingEdu.scoreLabel || ""}
                        onChange={(e) => setEditingEdu({ ...editingEdu, scoreLabel: e.target.value })}
                        placeholder="Current Aggregate"
                        className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Coursework (comma separated)</label>
                    <input
                      type="text"
                      value={editingEdu.coursework || ""}
                      onChange={(e) => setEditingEdu({ ...editingEdu, coursework: e.target.value })}
                      placeholder="Data Structures, Computer Networks"
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60">Achievements (comma separated)</label>
                    <textarea
                      rows={2}
                      value={editingEdu.achievements || ""}
                      onChange={(e) => setEditingEdu({ ...editingEdu, achievements: e.target.value })}
                      placeholder="Awarded Silver + Elite Java, Won first place in college hackathon"
                      className="w-full rounded-lg border border-white/10 bg-slate-900 p-3 text-xs text-white outline-none focus:border-violet-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-cyan-600 hover:bg-cyan-500 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer shadow-lg shadow-cyan-500/20"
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
                        <p className="text-[9px] text-white/40 mt-1">{ed.institution} ({ed.duration})</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditingEdu(ed)}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-cyan-400 transition-colors"
                        >
                          <Edit2 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleDeleteEdu(ed.id)}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-red-400 transition-colors"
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
    </div>
  );
}
