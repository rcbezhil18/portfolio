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
import Btn from "@/components/motion/Btn";
import { Reveal, Rise } from "@/components/motion/Reveal";

/** Texts the site itself once saved. The resume has a newer one. */
const OLD_OBJECTIVES = [/^Third-year B\.E\. Computer Science undergraduate/, /^Third-year Computer Science undergraduate/];

function resolveCareerObjective(dbObjective?: string): string {
  const cleaned = dbObjective?.trim();
  if (!cleaned || OLD_OBJECTIVES.some((o) => o.test(cleaned))) {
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
      <h3 className="text-base print:text-xs font-semibold text-brass print:text-violet-800">
        {title}
      </h3>
      {action}
    </div>
  );
}

function LabeledResumeRows({ rows }: { rows: ResumeLabeledGroup[] }) {
  return (
    <div className="space-y-1.5 sm:space-y-2 text-base print:text-xs leading-relaxed text-white/70  print:text-slate-800">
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
      setJdError("Paste a little more of the job description.");
      return;
    }
    setJdError(null);
    setJdLoading(true);
    try {
      const res = await matchResumeToJd(jdText);
      setJdMatch(res);
    } catch {
      setJdError("That did not work. Please try again.");
    } finally {
      setJdLoading(false);
    }
  };

  return (
    <div className="wrap space-y-12 pb-28 print:m-0 print:max-w-none print:space-y-4 print:p-0">
      <header className="page-head page-top print:hidden">
        <Rise as="h1" className="d1" text="Resume" />
        <div className="page-head-row">
          <Reveal as="p" className="lede" delay={160}>
            Read it here, print it, or download the PDF. Updated on 17 December 2026.
          </Reveal>
          <Reveal className="flex flex-wrap gap-3" delay={240}>
            <Btn
              href={GENERAL_RESUME_PDF_HREF}
              download="Ezhilarasan_M_Resume_General.pdf"
              onClick={() => showToast("Downloading Ezhilarasan_M_Resume_General.pdf", "success")}
              tone="brass"
              label="Download PDF"
              icon={<Download aria-hidden="true" />}
            />
            <Btn
              label={showJdMatcher ? "Hide role check" : "Does the role fit?"}
              icon={<Sparkles aria-hidden="true" />}
              aria-expanded={showJdMatcher}
              onClick={() => setShowJdMatcher((prev) => !prev)}
            />
            <Btn label="Print" icon={<Printer aria-hidden="true" />} onClick={handlePrint} />
            <Btn
              href={GENERAL_RESUME_PDF_HREF}
              target="_blank"
              rel="noopener noreferrer"
              label="Open PDF"
              icon={<FileText aria-hidden="true" />}
            />
          </Reveal>
        </div>
      </header>

      {showJdMatcher && (
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 0.84, 0.24, 1] }}
          className="role-fit print:hidden"
          aria-labelledby="role-fit-heading"
        >
          <div className="role-fit-ask">
            <h2 id="role-fit-heading" className="display d3">
              Does the role fit?
            </h2>
            <p className="text-mute">
              Paste a job description to compare it with the skills and projects on this site.
            </p>
            <textarea
              rows={5}
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              aria-label="Job description"
              placeholder="Paste the job requirements here"
            />
            <div className="flex flex-wrap items-center gap-4">
              <Btn
                label={jdLoading ? "Checking..." : "Check role fit"}
                tone="brass"
                icon={<Sparkles aria-hidden="true" />}
                onClick={handleAnalyzeJd}
                disabled={jdLoading}
                aria-busy={jdLoading}
              />
              {jdError && (
                <p role="alert" className="role-fit-error">
                  {jdError}{" "}
                  <button type="button" onClick={handleAnalyzeJd}>
                    Try again
                  </button>
                </p>
              )}
            </div>
          </div>

          {jdLoading && <RoleFitSkeleton />}

          {!jdLoading && jdMatch && (
            <div className="role-fit-answer">
              <p className="display d3">{jdMatch.result.matchScoreLabel}</p>
              <p>{jdMatch.result.fitSummary}</p>
              <ul className="role-fit-skills">
                {jdMatch.result.matchedSkills.map((sk) => (
                  <li key={sk}>{sk}</li>
                ))}
              </ul>
              <ul className="role-fit-work">
                {jdMatch.result.matchedProjects.map((proj) => (
                  <li key={proj.title}>
                    <Link href={proj.route.startsWith("/") ? proj.route : "/projects"}>
                      <span className="display">
                        {proj.title}
                        <ArrowUpRight aria-hidden="true" />
                      </span>
                      <span className="text-mute">{proj.relevance}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="text-mute text-sm">
                {jdMatch.source === "gemini" ? "Written by Gemini from the information on this site." : "Compared with the information on this site."}
              </p>
            </div>
          )}
        </motion.section>
      )}

      <article
        className="cv"
        id="resume-content"
      >
        <header className="text-center border-b border-white/10 pb-4 sm:pb-5 space-y-2 print:border-slate-300">
          <h2 className="text-xl sm:text-3xl font-semibold tracking-wide text-white print:text-black">
            {GENERAL_RESUME.fullName}
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-base print:text-xs text-white/70  print:text-slate-700">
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
                className="inline-flex items-center justify-center min-w-9 min-h-9 p-2 rounded bg-white/5 hover:bg-white/10 text-white/55 hover:text-white transition-colors cursor-pointer print:hidden"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </span>
            <span className="text-white/30 hidden sm:inline" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3 text-violet-400 shrink-0 print:text-violet-700" />
              {GENERAL_RESUME.location}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-base print:text-xs text-white/70  print:text-slate-700">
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
                  className="text-violet-300 hover:text-white underline underline-offset-2 decoration-violet-400/40 print:text-slate-800 print:no-underline inline-flex items-center gap-0.5 min-[360px]:whitespace-nowrap max-[359px]:break-all"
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
          <p className="text-base print:text-xs leading-relaxed text-white/70  print:text-slate-800">
            {resolveCareerObjective(bio?.objective)}
          </p>
        </section>

        <section className="space-y-2.5">
          <ResumeSectionHeading
            title="Education"
            action={
              <Link
                href="/education"
                className="text-base print:text-xs font-medium text-violet-300 hover:text-white inline-flex items-center gap-0.5 print:hidden"
              >
                Details
                <ArrowUpRight className="w-3 h-3 shrink-0" />
              </Link>
            }
          />
          <div className="space-y-2.5">
            {GENERAL_RESUME.education.map((edu) => (
              <div key={edu.institution} className="space-y-0.5 text-base print:text-xs">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
                  <h4 className="font-bold text-white print:text-black">{edu.institution}</h4>
                  <span className="text-base print:text-xs font-medium text-violet-300 print:text-slate-700 shrink-0">
                    {edu.duration}
                  </span>
                </div>
                {edu.details && (
                  <p className="text-base print:text-xs text-white/70  print:text-slate-800 break-words">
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
              <div key={exp.role} className="space-y-1.5 text-base print:text-xs">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
                  <h4 className="font-bold text-white print:text-black">
                    {exp.role}{" "}
                    <span className="font-normal text-white/60 print:text-slate-600">
                      — {exp.location}
                    </span>
                  </h4>
                  <span className="text-base print:text-xs font-medium text-violet-300 print:text-slate-700 shrink-0">
                    {exp.duration}
                  </span>
                </div>
                <ul className="list-disc pl-4 sm:pl-5 space-y-1 text-base print:text-xs text-white/70  leading-relaxed print:text-slate-800">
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
                className="text-base print:text-xs font-medium text-violet-300 hover:text-white inline-flex items-center gap-0.5 print:hidden"
              >
                All Projects
                <ArrowUpRight className="w-3 h-3 shrink-0" />
              </Link>
            }
          />
          <div className="space-y-3.5">
            {GENERAL_RESUME.projects.map((proj) => (
              <div key={proj.title} className="space-y-1.5 text-base print:text-xs">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <div className="min-w-0">
                    <h4 className="font-bold text-white print:text-black break-words">
                      {proj.title}
                    </h4>
                    <p className="text-white/60 print:text-slate-600 mt-0.5 break-words">Tech Stack: {proj.techStack}</p>
                    <p className="text-base print:text-xs text-white/55  print:text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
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
                  <span className="text-base print:text-xs font-medium text-violet-300 print:text-slate-700 shrink-0">
                    {proj.timeline}
                  </span>
                </div>
                <ul className="list-disc pl-4 sm:pl-5 space-y-1 text-base print:text-xs text-white/70  leading-relaxed print:text-slate-800">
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
                className="text-base print:text-xs font-medium text-violet-300 hover:text-white inline-flex items-center gap-0.5 print:hidden"
              >
                Details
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
                className="text-base print:text-xs font-medium text-violet-300 hover:text-white inline-flex items-center gap-0.5 print:hidden"
              >
                See them all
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
