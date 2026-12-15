"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Download,
  Printer,
  Mail,
  Phone,
  MapPin,
  Globe,
  Sparkles,
  ArrowUpRight,
  ExternalLink,
  FileText,
  Copy,
} from "lucide-react";
import { matchResumeToJd, type JdMatchResult } from "@/lib/ai-client";
import { getBio, type BioData } from "@/lib/supabase";
import {
  GENERAL_RESUME,
  GENERAL_RESUME_PDF_HREF,
  type ResumeLabeledGroup,
} from "@/data/general-resume";
import { CURATED_BIO } from "@/data/curated-v1-seed";
import { RoleFitSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/ToastProvider";

const LEGACY_SEED_OBJECTIVE =
  "Third-year B.E. Computer Science undergraduate (CGPA 7.57) and Full-Stack & Applied AI Engineer focused on production Next.js/React platforms, PostgreSQL & Cloud Firestore data architectures, and real-time computer vision.";

function resolveCareerObjective(dbObjective?: string): string {
  const cleaned = dbObjective?.trim();
  if (!cleaned || cleaned === LEGACY_SEED_OBJECTIVE) {
    return GENERAL_RESUME.careerObjective;
  }
  return cleaned;
}

function ResumeSectionHeading({
  title,
  action,
}: {
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-1.5 print:border-slate-300">
      <h3 className="text-[11px] sm:text-xs uppercase font-bold tracking-widest text-violet-400 print:text-violet-800">
        {title}
      </h3>
      {action}
    </div>
  );
}

function LabeledResumeRows({ rows }: { rows: ResumeLabeledGroup[] }) {
  return (
    <div className="space-y-1.5 sm:space-y-2 text-xs leading-relaxed text-white/70 font-light print:text-slate-800">
      {rows.map((row) => (
        <p key={row.label} className="break-words">
          <strong className="font-semibold text-white print:text-black">{row.label}:</strong>{" "}
          <span>{row.items}</span>
        </p>
      ))}
    </div>
  );
}

export default function ResumeClient({
  initialBio = CURATED_BIO,
}: {
  initialBio?: BioData;
}) {
  const [bio, setBio] = useState<BioData>(initialBio);
  const [showJdMatcher, setShowJdMatcher] = useState(false);
  const [jdText, setJdText] = useState("");
  const [jdLoading, setJdLoading] = useState(false);
  const [jdError, setJdError] = useState<string | null>(null);
  const [jdMatch, setJdMatch] = useState<{ source: string; result: JdMatchResult } | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    let active = true;
    getBio().then((b) => {
      if (active) setBio(b);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(GENERAL_RESUME.email);
      showToast(`Copied email: ${GENERAL_RESUME.email}`, "success");
    } catch {
      showToast("Could not copy email to clipboard", "error");
    }
  };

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

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-5 sm:py-12 space-y-5 sm:space-y-8 print:p-0 print:my-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-white/5 pb-4 sm:pb-6 print:hidden">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black">Resume</h1>
            <span className="text-[10px] font-mono text-white/75 bg-white/5 border border-white/10 px-2 py-0.5 rounded-full">
              Last updated: 2026-12-14
            </span>
          </div>
          <p className="text-xs sm:text-sm text-white/55 font-light">
            General software engineering resume for Ezhilarasan M (Ezhil) on{" "}
            <span className="text-white/75 font-medium">ezhil.tech</span> — view, print A4, or download PDF.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5 shrink-0 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setShowJdMatcher((prev) => !prev)}
            className="px-3 sm:px-4 py-2 rounded-full bg-violet-600/15 hover:bg-violet-600/25 border border-violet-500/30 text-[11px] sm:text-xs font-semibold text-violet-300 flex items-center justify-center gap-1.5 sm:gap-2 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            {showJdMatcher ? "Hide Role Fit AI" : "Check Role Fit"}
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="px-3 sm:px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1.5 sm:gap-2 transition-all cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 shrink-0" />
            Print CV
          </button>

          <a
            href={GENERAL_RESUME_PDF_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 sm:px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1.5 sm:gap-2 transition-all cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            Open PDF
          </a>

          <a
            href={GENERAL_RESUME_PDF_HREF}
            download="Ezhilarasan_M_Resume_General.pdf"
            onClick={() => showToast("Downloading Ezhilarasan_M_Resume_General.pdf", "success")}
            className="px-3 sm:px-4 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-[11px] sm:text-xs font-semibold text-white flex items-center justify-center gap-1.5 sm:gap-2 transition-all cursor-pointer shadow-lg shadow-violet-500/20"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Download PDF
          </a>
        </div>
      </div>

      {showJdMatcher && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-violet-500/25 bg-slate-950/60 backdrop-blur-md space-y-3 sm:space-y-4 print:hidden"
        >
          <div className="space-y-0.5">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-violet-400" />
              Recruiter Role-Fit Analyzer
            </h2>
            <p className="text-[11px] text-white/55 font-light">
              Paste a job description to map requirements directly against Ezhilarasan&apos;s verified projects and credentials.
            </p>
          </div>

          <textarea
            rows={3}
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            aria-label="Job description input for Role-Fit analysis"
            placeholder="Paste Full-Stack / Next.js / Firebase / PostgreSQL / Applied AI job requirements..."
            className="w-full rounded-xl border border-white/10 bg-slate-900/50 p-3 text-xs text-white placeholder-white/30 outline-none focus:border-violet-500 resize-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            {jdError ? (
              <div className="flex items-center gap-2">
                <p className="text-xs text-red-400">{jdError}</p>
                <button
                  type="button"
                  onClick={handleAnalyzeJd}
                  className="text-[11px] font-semibold text-violet-300 underline cursor-pointer"
                >
                  Retry
                </button>
              </div>
            ) : (
              <span className="text-[11px] text-white/75 font-light">
                Uses verified portfolio evidence only.
              </span>
            )}
            <button
              type="button"
              onClick={handleAnalyzeJd}
              disabled={jdLoading}
              aria-busy={jdLoading}
              className="px-5 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {jdLoading ? "Analyzing..." : "Analyze Role Fit"}
            </button>
          </div>

          {jdLoading && <RoleFitSkeleton />}

          {!jdLoading && jdMatch && (
            <div className="pt-3 border-t border-white/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  {jdMatch.result.matchScoreLabel}
                </span>
                <span className="text-[10px] text-white/75 uppercase tracking-wider">
                  {jdMatch.source === "gemini" ? "Gemini Analysis" : "Portfolio Match Engine"}
                </span>
              </div>
              <p className="text-xs text-white/70 leading-relaxed">{jdMatch.result.fitSummary}</p>
              <div className="flex flex-wrap gap-1.5">
                {jdMatch.result.matchedSkills.map((sk) => (
                  <span
                    key={sk}
                    className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-violet-300"
                  >
                    {sk}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {jdMatch.result.matchedProjects.map((proj) => (
                  <Link
                    key={proj.title}
                    href={proj.route.startsWith("/") ? proj.route : "/projects"}
                    className="p-3 rounded-xl border border-white/10 bg-white/[0.02] hover:border-violet-500/40 transition-colors space-y-1 block"
                  >
                    <p className="text-xs font-semibold text-white flex items-center justify-between gap-1">
                      <span className="truncate">{proj.title}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                    </p>
                    <p className="text-[11px] text-white/55 line-clamp-2">{proj.relevance}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}

      <article
        className="p-4 sm:p-9 rounded-2xl sm:rounded-3xl border border-white/10 bg-slate-950/40 shadow-2xl backdrop-blur-md space-y-5 sm:space-y-6 print:border-none print:bg-transparent print:p-0 print:shadow-none print:text-black select-text"
        id="resume-content"
      >
        <header className="text-center border-b border-white/10 pb-4 sm:pb-5 space-y-2 print:border-slate-300">
          <h2 className="text-xl sm:text-3xl font-black tracking-wide text-white print:text-black">
            {GENERAL_RESUME.fullName}
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] sm:text-xs text-white/70 font-light print:text-slate-700">
            <a
              href={GENERAL_RESUME.phoneHref}
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-violet-400 shrink-0 print:text-violet-700" />
              {GENERAL_RESUME.phoneDisplay}
            </a>
            <span className="text-white/30 hidden sm:inline" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-1">
              <a
                href={`mailto:${GENERAL_RESUME.email}`}
                className="inline-flex items-center gap-1 hover:text-white transition-colors break-all"
              >
                <Mail className="w-3 h-3 text-violet-400 shrink-0 print:text-violet-700" />
                {GENERAL_RESUME.email}
              </a>
              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                aria-label="Copy resume email"
                title="Copy email"
                className="p-0.5 rounded bg-white/5 hover:bg-white/10 text-white/55 hover:text-white transition-colors cursor-pointer print:hidden"
              >
                <Copy className="w-2.5 h-2.5" />
              </button>
            </span>
            <span className="text-white/30 hidden sm:inline" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3 text-violet-400 shrink-0 print:text-violet-700" />
              {GENERAL_RESUME.location}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] sm:text-xs text-white/70 font-light print:text-slate-700">
            {GENERAL_RESUME.links.map((item, idx) => (
              <span key={item.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <span className="text-white/30 mr-1.5 hidden sm:inline" aria-hidden="true">
                    |
                  </span>
                )}
                <span className="font-semibold text-white print:text-black">{item.label}:</span>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet-300 hover:text-white underline underline-offset-2 decoration-violet-400/40 print:text-slate-800 print:no-underline inline-flex items-center gap-0.5 break-all"
                >
                  {item.label === "Portfolio" && (
                    <Globe className="w-3 h-3 shrink-0 text-violet-400 print:hidden" />
                  )}
                  {item.display}
                </a>
              </span>
            ))}
          </div>
        </header>

        <section className="space-y-2">
          <ResumeSectionHeading title="Career Objective" />
          <p className="text-xs leading-relaxed text-white/70 font-light print:text-slate-800">
            {resolveCareerObjective(bio?.objective)}
          </p>
        </section>

        <section className="space-y-2.5">
          <ResumeSectionHeading
            title="Education"
            action={
              <Link
                href="/education"
                className="text-[11px] font-medium text-violet-300 hover:text-white inline-flex items-center gap-0.5 print:hidden"
              >
                Full Record
                <ArrowUpRight className="w-3 h-3 shrink-0" />
              </Link>
            }
          />
          <div className="space-y-2.5">
            {GENERAL_RESUME.education.map((edu) => (
              <div key={edu.institution} className="space-y-0.5 text-xs">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
                  <h4 className="font-bold text-white print:text-black">{edu.institution}</h4>
                  <span className="text-[11px] font-medium text-violet-300 print:text-slate-700 shrink-0">
                    {edu.duration}
                  </span>
                </div>
                {edu.details && (
                  <p className="text-xs text-white/70 font-light print:text-slate-800 break-words">
                    {edu.details}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <ResumeSectionHeading title="Work Experience" />
          <div className="space-y-3.5">
            {GENERAL_RESUME.workExperience.map((exp) => (
              <div key={exp.role} className="space-y-1.5 text-xs">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
                  <h4 className="font-bold text-white print:text-black">
                    {exp.role}{" "}
                    <span className="font-normal text-white/60 print:text-slate-600">
                      — {exp.location}
                    </span>
                  </h4>
                  <span className="text-[11px] font-medium text-violet-300 print:text-slate-700 shrink-0">
                    {exp.duration}
                  </span>
                </div>
                <ul className="list-disc pl-4 sm:pl-5 space-y-1 text-xs text-white/70 font-light leading-relaxed print:text-slate-800">
                  {exp.highlights.map((bullet, idx) => (
                    <li key={idx} className="break-words">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <ResumeSectionHeading
            title="Projects"
            action={
              <Link
                href="/projects"
                className="text-[11px] font-medium text-violet-300 hover:text-white inline-flex items-center gap-0.5 print:hidden"
              >
                All Projects
                <ArrowUpRight className="w-3 h-3 shrink-0" />
              </Link>
            }
          />
          <div className="space-y-3.5">
            {GENERAL_RESUME.projects.map((proj) => (
              <div key={proj.title} className="space-y-1.5 text-xs">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <div className="min-w-0">
                    <h4 className="font-bold text-white print:text-black break-words">
                      {proj.title}
                    </h4>
                    <p className="text-[11px] text-white/55 font-light print:text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
                      <span>{proj.techStack}</span>
                      <span className="text-white/30" aria-hidden="true">|</span>
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-violet-300 hover:text-white inline-flex items-center gap-0.5 underline underline-offset-2 decoration-violet-400/40 print:text-slate-700 print:no-underline"
                      >
                        {proj.liveLabel}
                        <ExternalLink className="w-2.5 h-2.5 shrink-0 print:hidden" />
                      </a>
                      <span className="text-white/30 print:hidden" aria-hidden="true">|</span>
                      <Link
                        href={proj.caseStudyRoute}
                        className="text-violet-300 hover:text-white inline-flex items-center gap-0.5 print:hidden"
                      >
                        Case Study
                        <ArrowUpRight className="w-3 h-3 shrink-0" />
                      </Link>
                    </p>
                  </div>
                  <span className="text-[11px] font-medium text-violet-300 print:text-slate-700 shrink-0">
                    {proj.timeline}
                  </span>
                </div>
                <ul className="list-disc pl-4 sm:pl-5 space-y-1 text-xs text-white/70 font-light leading-relaxed print:text-slate-800">
                  {proj.highlights.map((bullet, idx) => (
                    <li key={idx} className="break-words">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-2.5">
          <ResumeSectionHeading
            title="Skills"
            action={
              <Link
                href="/skills"
                className="text-[11px] font-medium text-violet-300 hover:text-white inline-flex items-center gap-0.5 print:hidden"
              >
                Skill Matrix
                <ArrowUpRight className="w-3 h-3 shrink-0" />
              </Link>
            }
          />
          <LabeledResumeRows rows={GENERAL_RESUME.skills} />
        </section>

        <section className="space-y-2.5">
          <ResumeSectionHeading
            title="Certifications"
            action={
              <Link
                href="/certifications"
                className="text-[11px] font-medium text-violet-300 hover:text-white inline-flex items-center gap-0.5 print:hidden"
              >
                Verify All
                <ArrowUpRight className="w-3 h-3 shrink-0" />
              </Link>
            }
          />
          <LabeledResumeRows rows={GENERAL_RESUME.certifications} />
        </section>

        <section className="space-y-2.5">
          <ResumeSectionHeading title="Achievements & Leadership" />
          <LabeledResumeRows rows={GENERAL_RESUME.achievementsAndLeadership} />
        </section>

        <section className="space-y-2.5">
          <ResumeSectionHeading title="Additional Information" />
          <LabeledResumeRows rows={GENERAL_RESUME.additionalInformation} />
        </section>
      </article>
    </div>
  );
}
