"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  ChevronDown,
  Code2,
  Cpu,
  Download,
  HelpCircle,
  Send,
  ShieldCheck,
} from "lucide-react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";
import { HOME_FAQS } from "@/lib/seo";
import confetti from "canvas-confetti";

const titles = [
  "Full Stack Developer",
  "Computer Science Engineering Student",
  "Applied AI & Cloud Engineer",
  "Backend & System Design Builder",
];

const PROOF_CARDS = [
  {
    badge: "Internship",
    title: "ExamSeat · AJ Solutions",
    detail: "React, Node.js, PostgreSQL 3NF & 3 PDFKit engines shipped in production sprint.",
    href: "/projects/examseat-internship",
    icon: Briefcase,
  },
  {
    badge: "1st Prize Expo",
    title: "Medflix · Gemini OCR",
    detail: "Verified pharmacy workflow with Schedule-H gate & atomic Firestore stock locks.",
    href: "/projects/medflix",
    icon: Award,
  },
  {
    badge: "Edge Vision AI",
    title: "Signify · 28.5 FPS WASM",
    detail: "97.07% ISL / 99.24% ASL client-side MediaPipe + Three.js 3D sign avatar.",
    href: "/projects/signify",
    icon: Cpu,
  },
  {
    badge: "Benchmarks",
    title: "222+ LeetCode · 7.57 CGPA",
    detail: "Top 4.86% problem solving, NPTEL Elite Silver Java, IITM AI/ML 92%.",
    href: "/certifications",
    icon: Code2,
  },
];

export default function HomeClient() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [currentText, setCurrentText] = useState("Full Stack Developer");
  const [isDeleting, setIsDeleting] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const fullText = titles[titleIdx];
    const typingSpeed = isDeleting ? 30 : 75;

    if (!isDeleting && currentText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), 1600);
    } else if (isDeleting && currentText === "") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsDeleting(false);
      setTitleIdx((prev) => (prev + 1) % titles.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText(
          isDeleting
            ? fullText.substring(0, currentText.length - 1)
            : fullText.substring(0, currentText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIdx]);

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#8b5cf6", "#06b6d4", "#ec4899"],
    });
  };

  return (
    <div className="relative flex flex-col items-center px-3.5 sm:px-6 overflow-hidden pt-5 sm:pt-12 pb-8 sm:pb-14 space-y-12 sm:space-y-16">
      {/* Ambient Aurora Floating Glows (strictly non-blocking) */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-52 h-52 sm:w-80 sm:h-80 rounded-full bg-violet-600/10 blur-[80px] sm:blur-[100px] animate-aurora pointer-events-none -z-10" />
      <div
        className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-60 h-60 sm:w-96 sm:h-96 rounded-full bg-cyan-600/10 blur-[90px] sm:blur-[120px] animate-aurora pointer-events-none -z-10"
        style={{ animationDelay: "-5s" }}
      />

      {/* Hero Section (Visible immediately at opacity 1 for 0ms LCP & Search Crawlers) */}
      <section className="max-w-4xl w-full text-center relative z-10 isolate space-y-4 sm:space-y-6 select-none">
        <div className="space-y-2.5 sm:space-y-4">
          <h1 className="text-[28px] leading-[1.15] sm:text-6xl md:text-7xl font-extrabold tracking-tight">
            Hi, I&apos;m{" "}
            <span className="whitespace-nowrap bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">
              Ezhilarasan M
            </span>
          </h1>

          <div className="min-h-[2rem] sm:min-h-[2.5rem] text-sm sm:text-2xl md:text-3xl text-white/75 font-medium flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 px-2 text-center">
            <span className="text-violet-400 border-r-2 border-violet-500/80 pr-1 leading-snug">
              {currentText}
            </span>
          </div>
        </div>

        <p className="max-w-sm sm:max-w-2xl mx-auto text-[13px] sm:text-base text-white/75 leading-relaxed font-light">
          Full-Stack Software Engineer &amp; B.E. CSE (&apos;28) student at Ramco Institute of Technology building production{" "}
          <strong className="font-medium text-white/90">Next.js, React, Firebase, PostgreSQL</strong>, and{" "}
          <strong className="font-medium text-white/90">Applied AI systems</strong>{" "}with resilient backend &amp; system design.
        </p>

        {/* Interactive Circular Portrait */}
        <motion.button
          type="button"
          onClick={triggerConfetti}
          aria-label="Celebrate with confetti"
          title="Click for confetti"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="relative w-28 h-28 sm:w-36 sm:h-36 mx-auto cursor-pointer group block rounded-full bg-transparent border-0 p-0"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-violet-600 via-fuchsia-500 to-cyan-400 blur-md opacity-70 group-hover:opacity-100 group-hover:blur-lg transition-all duration-300 pointer-events-none" />
          <div className="absolute inset-1 rounded-full bg-slate-950 flex items-center justify-center border border-white/10 z-10 overflow-hidden">
            <img
              src="/images/ezhilarasan-portrait.webp"
              alt="Ezhilarasan M (Ezhil) — Full-Stack Developer & Software Engineer"
              width={144}
              height={144}
              fetchPriority="high"
              className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        </motion.button>

        {/* Action Buttons Grid */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2.5 sm:gap-4 w-full max-w-[320px] sm:max-w-none mx-auto pt-2 sm:pt-4">
          <Link
            href="/projects"
            className="group px-3.5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-white text-black text-xs sm:text-base font-semibold hover:bg-white/90 transition-all flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer shadow-xl shadow-white/5 hover:scale-105 active:scale-95"
          >
            View Projects
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform shrink-0" />
          </Link>
          <Link
            href="/contact?intent=hire"
            className="px-3.5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs sm:text-base font-semibold text-white transition-all flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer hover:scale-105 active:scale-95"
          >
            Hire Me
            <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-violet-400 shrink-0" />
          </Link>
          <Link
            href="/resume"
            className="col-span-2 sm:col-span-1 px-4 py-2.5 sm:px-6 sm:py-3 rounded-full bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/20 text-xs sm:text-base font-semibold text-violet-300 transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-105 active:scale-95"
          >
            Download Resume
            <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          </Link>
        </div>

        {/* Socials Connection */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 pt-1 sm:pt-3 text-white/75">
          <a
            href="https://github.com/rcbezhil18"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-2.5 rounded-full hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com/in/ezhilarasan--m"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="p-2.5 rounded-full hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Verified Engineering Proof Strip */}
      <section aria-labelledby="proof-heading" className="max-w-5xl w-full space-y-5 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-violet-400 font-bold">
              Verified Production &amp; Academic Proof
            </p>
            <h2 id="proof-heading" className="text-xl sm:text-2xl font-black text-white">
              Engineering Highlights
            </h2>
          </div>
          <Link
            href="/about"
            className="text-xs font-semibold text-violet-300 hover:text-white inline-flex items-center gap-1 transition-colors"
          >
            Full Journey &amp; Metrics
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROOF_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                href={card.href}
                className="h-full flex flex-col justify-between p-4 sm:p-5 rounded-2xl border border-white/10 bg-slate-950/40 hover:border-violet-500/40 transition-all glass-card space-y-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/50 border border-cyan-800/30 px-2 py-0.5 rounded">
                      {card.badge}
                    </span>
                    <Icon className="w-4 h-4 text-violet-400 shrink-0" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs text-white/60 leading-relaxed font-light">{card.detail}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-violet-300 pt-1">
                  Explore
                  <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Expandable Frequently Asked Questions (AI Mode & Search Rich Snippet Ready) */}
      <section id="faq" aria-labelledby="faq-heading" className="max-w-4xl w-full space-y-5 relative z-10">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-violet-400 font-bold">
            <HelpCircle className="w-3.5 h-3.5" />
            Quick Answers
          </div>
          <h2 id="faq-heading" className="text-2xl sm:text-3xl font-black text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-white/55 font-light max-w-xl mx-auto">
            Verified details about Ezhilarasan M (Ezhil), engineering stack, production builds, and hiring availability.
          </p>
        </div>

        <div className="space-y-3">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={item.question}
                className="rounded-2xl border border-white/10 bg-slate-950/40 backdrop-blur-md overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full px-4 sm:px-6 py-4 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-white/[0.03] transition-colors"
                >
                  <span className="text-xs sm:text-sm font-bold text-white leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-violet-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${idx}`}
                    className="px-4 sm:px-6 pb-4 pt-1 text-xs sm:text-sm text-white/70 leading-relaxed font-light border-t border-white/5"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-[11px] text-white/55">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Verified India DPDP Act 2023 Compliant Portfolio
          </span>
          <Link href="/blog/backend-and-system-design-in-production" className="text-violet-300 hover:text-white underline underline-offset-2">
            Read Backend &amp; System Design Architecture →
          </Link>
        </div>
      </section>
    </div>
  );
}
