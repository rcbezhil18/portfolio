"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Download, Printer, Briefcase, Mail, Phone, MapPin, Globe, Sparkles, ArrowUpRight } from "lucide-react";
import { matchResumeToJd, type JdMatchResult } from "@/lib/ai-client";
import {
  getBio,
  getEducation,
  getProjects,
  getSkills,
  type BioData,
  type EducationItem,
  type Project,
  type Skill,
} from "@/lib/supabase";

export default function Resume() {
  const [bio, setBio] = useState<BioData | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [education, setEducation] = useState<EducationItem[]>([]);
  const [showJdMatcher, setShowJdMatcher] = useState(false);
  const [jdText, setJdText] = useState("");
  const [jdLoading, setJdLoading] = useState(false);
  const [jdError, setJdError] = useState<string | null>(null);
  const [jdMatch, setJdMatch] = useState<{ source: string; result: JdMatchResult } | null>(null);

  useEffect(() => {
    Promise.all([getBio(), getProjects(), getSkills(), getEducation()]).then(
      ([b, p, s, e]) => {
        setBio(b);
        setProjects(p);
        setSkills(s);
        setEducation(e);
      }
    );
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleAnalyzeJd = async () => {
    if (jdText.trim().length < 15) {
      setJdError("Paste at least a short role description (15+ characters).");
      return;
    }
    setJdError(null);
    setJdLoading(true);
    try {
      const res = await matchResumeToJd(jdText);
      setJdMatch(res);
    } catch {
      setJdError("Unable to analyze role description right now.");
    } finally {
      setJdLoading(false);
    }
  };

  const skillCategories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-8 print:p-0 print:my-0 select-none">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6 print:hidden">
        <div className="space-y-1">
          <h1 className="text-3xl font-black">Curriculum Vitae</h1>
          <p className="text-sm text-white/50 font-light">
            Download or print my engineering resume from ezhil.tech.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setShowJdMatcher((prev) => !prev)}
            className="px-4 py-2 rounded-full bg-violet-600/15 hover:bg-violet-600/25 border border-violet-500/30 text-xs font-semibold text-violet-300 flex items-center gap-2 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {showJdMatcher ? "Hide Role Fit AI" : "Check Role Fit (AI)"}
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Resume
          </button>
          <a
            href="/Resume_Ezhilarasan_M.pdf"
            download="Resume_Ezhilarasan_M.pdf"
            className="px-4 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-violet-500/20"
          >
            <Download className="w-3.5 h-3.5" />
            Download ATS Resume (PDF)
          </a>
        </div>
      </div>

      {showJdMatcher && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-3xl border border-violet-500/25 bg-slate-950/60 backdrop-blur-md space-y-4 print:hidden"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="space-y-0.5">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet-400" />
                Recruiter Role-Fit Analyzer
              </h2>
              <p className="text-[11px] text-white/50 font-light">
                Paste a job description to map requirements directly against Ezhilarasan&apos;s verified projects and credentials.
              </p>
            </div>
          </div>

          <textarea
            rows={3}
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            placeholder="Paste Full-Stack / Next.js / Firebase / PostgreSQL / Applied AI job requirements..."
            className="w-full rounded-xl border border-white/10 bg-slate-900/50 p-3 text-xs text-white placeholder-white/30 outline-none focus:border-violet-500 resize-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            {jdError ? (
              <p className="text-xs text-red-400">{jdError}</p>
            ) : (
              <span className="text-[11px] text-white/40 font-light">
                Uses verified portfolio evidence only.
              </span>
            )}
            <button
              type="button"
              onClick={handleAnalyzeJd}
              disabled={jdLoading}
              className="px-5 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {jdLoading ? "Analyzing..." : "Analyze Role Fit"}
            </button>
          </div>

          {jdMatch && (
            <div className="pt-3 border-t border-white/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  {jdMatch.result.matchScoreLabel}
                </span>
                <span className="text-[10px] text-white/40 uppercase tracking-wider">
                  {jdMatch.source === "gemini" ? "Gemini Analysis" : "Portfolio Match Engine"}
                </span>
              </div>
              <p className="text-xs text-white/75 leading-relaxed">{jdMatch.result.fitSummary}</p>
              <div className="flex flex-wrap gap-1.5">
                {jdMatch.result.matchedSkills.map((sk, idx) => (
                  <span key={idx} className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-violet-300">
                    {sk}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {jdMatch.result.matchedProjects.map((proj, idx) => (
                  <Link
                    key={idx}
                    href={proj.route.startsWith("/") ? proj.route : "/projects"}
                    className="p-3 rounded-xl border border-white/10 bg-white/[0.02] hover:border-violet-500/40 transition-colors space-y-1 block"
                  >
                    <p className="text-xs font-semibold text-white flex items-center justify-between gap-1">
                      <span className="truncate">{proj.title}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                    </p>
                    <p className="text-[11px] text-white/50 line-clamp-2">{proj.relevance}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-8 sm:p-12 rounded-3xl border border-white/10 bg-slate-950/40 shadow-2xl backdrop-blur-md space-y-8 print:border-none print:bg-transparent print:p-0 print:shadow-none print:text-black"
        id="resume-content"
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-white/10 pb-6 print:border-slate-300">
          <div className="space-y-2">
            <h2 className="text-3xl font-black tracking-tight text-white print:text-black">
              Ezhilarasan M
            </h2>
            <p className="text-sm font-semibold text-violet-400 uppercase tracking-widest print:text-violet-700">
              Full-Stack &amp; Applied AI Engineer · CSE &apos;28
            </p>
            <p className="text-xs text-white/50 font-light max-w-sm print:text-slate-600">
              Ramco Institute of Technology (Autonomous) · Register 953624104043 · IEEE #102259844
            </p>
          </div>

          <div className="space-y-1.5 text-xs text-white/70 font-light print:text-slate-700">
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-violet-400 shrink-0 print:text-violet-700" />
              mu8754263278@gmail.com
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-violet-400 shrink-0 print:text-violet-700" />
              +91 87542 63278
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-violet-400 shrink-0 print:text-violet-700" />
              Tamil Nadu, India
            </p>
            <p className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-violet-400 shrink-0 print:text-violet-700" />
              ezhil.tech · linkedin.com/in/ezhilarasan--m
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xs uppercase font-bold tracking-widest text-violet-400 print:text-violet-700">
            Career Objective
          </h3>
          <p className="text-xs text-white/70 leading-relaxed font-light print:text-slate-800">
            {bio?.objective ||
              "Third-year B.E. Computer Science undergraduate (CGPA 7.57) and Full-Stack & Applied AI Engineer focused on production Next.js/React platforms, PostgreSQL & Cloud Firestore data architectures, and real-time computer vision."}
          </p>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xs uppercase font-bold tracking-widest text-violet-400 print:text-violet-700">
            Technical Skillset
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-white/70 font-light print:text-slate-800">
            {skillCategories.map((cat) => (
              <p key={cat}>
                <strong className="text-white font-medium print:text-black">{cat}:</strong>{" "}
                {skills
                  .filter((s) => s.category === cat)
                  .map((s) => s.name)
                  .join(", ")}
              </p>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs uppercase font-bold tracking-widest text-violet-400 print:text-violet-700">
            Flagship Production &amp; Engineering Projects
          </h3>
          <div className="space-y-4">
            {projects.slice(0, 6).map((p) => (
              <div key={p.id}>
                <div className="flex items-center justify-between text-xs font-bold text-white print:text-black">
                  <span className="flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-violet-400 print:text-violet-700" />
                    {p.title}
                  </span>
                  <span>{p.timeline}</span>
                </div>
                <p className="text-[11px] text-white/50 print:text-slate-500 font-light mt-0.5">
                  {p.techStack.join(", ")}
                </p>
                <p className="text-xs text-white/65 print:text-slate-800 font-light mt-1">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs uppercase font-bold tracking-widest text-violet-400 print:text-violet-700">
            Education Profile
          </h3>
          {education.map((ed) => (
            <div key={ed.id} className="flex justify-between items-start text-xs text-white print:text-black pt-1">
              <div>
                <strong className="font-semibold">{ed.degree}</strong>
                <p className="text-[11px] text-white/55 print:text-slate-500 font-light">
                  {ed.institution} · {ed.location}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span>{ed.duration}</span>
                <p className="text-[11px] text-violet-300 print:text-violet-700 font-semibold mt-0.5">
                  {ed.score}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
