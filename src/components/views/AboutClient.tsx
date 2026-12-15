"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Award, GraduationCap, Milestone } from "lucide-react";
import { getBio, getProjects, getCertifications, type BioData } from "@/lib/supabase";
import {
  CURATED_BIO,
  CURATED_CERTIFICATES,
  CURATED_PROJECTS,
} from "@/data/curated-v1-seed";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

interface TimelineEvent {
  year: string;
  title: string;
  location: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const timelineData: TimelineEvent[] = [
  {
    year: "Aug 2024 - May 2028",
    title: "B.E. Computer Science & Engineering",
    location: "Ramco Institute of Technology (RIT), Tamil Nadu",
    description:
      "3rd Year CSE undergraduate maintaining 7.57 CGPA, building full-stack platforms, relational/Firestore databases, and edge computer vision.",
    icon: GraduationCap,
  },
  {
    year: "Jun 2026",
    title: "Full-Stack Development Intern — AJ Solutions",
    location: "Sivakasi, Tamil Nadu",
    description:
      "Engineered and shipped ExamSeat with React, Node/Express, PostgreSQL, cohort-alternating allocation logic, and 3 PDFKit engines.",
    icon: Award,
  },
  {
    year: "2026",
    title: "1st Prize — RIT Project Expo & CTF Winner",
    location: "Rajapalayam, Tamil Nadu",
    description:
      "Awarded 1st Prize for Medflix (Gemini Vision OCR + Schedule-H pharmacy platform) and Cipher Carnival CTF First Place.",
    icon: Award,
  },
  {
    year: "2022 - 2024",
    title: "Higher Secondary School Certificate (12th Grade)",
    location: "Tamil Nadu State Board",
    description:
      "Completed secondary education focusing on Computer Science, Physics, Chemistry, and Mathematics with 84.5% aggregate.",
    icon: Milestone,
  },
];

export default function AboutClient({
  initialBio = CURATED_BIO,
  initialProjectsCount = CURATED_PROJECTS.length,
  initialCertsCount = CURATED_CERTIFICATES.length,
}: {
  initialBio?: BioData;
  initialProjectsCount?: number;
  initialCertsCount?: number;
}) {
  const [bio, setBio] = useState<BioData>(initialBio);
  const [projectsCount, setProjectsCount] = useState(initialProjectsCount);
  const [certsCount, setCertsCount] = useState(initialCertsCount);

  const stats: StatItem[] = [
    { value: projectsCount, suffix: "+", label: "Major Builds" },
    { value: 222, suffix: "+", label: "LeetCode Solved" },
    { value: parseFloat(bio.gpaValue) || 7.57, suffix: "", label: "Academic CGPA" },
    { value: certsCount, suffix: "+", label: "Major Credentials" },
  ];

  useEffect(() => {
    let active = true;
    Promise.all([getBio(), getProjects(), getCertifications()]).then(
      ([bioData, projects, certs]) => {
        if (!active) return;
        setBio(bioData);
        setProjectsCount(projects.length);
        setCertsCount(certs.length);
      }
    );
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-8 sm:space-y-16">
      {/* Page Header */}
      <div className="text-center space-y-2 sm:space-y-3">
        <p className="text-[11px] sm:text-xs uppercase tracking-widest text-violet-400 font-bold">
          My Journey
        </p>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black leading-tight">
          About <span className="whitespace-nowrap">Ezhilarasan M (Ezhil)</span>
        </h1>
      </div>

      {/* Intro Grid (Rendered immediately in static HTML) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 items-start">
        <div className="order-first md:order-last rounded-2xl border border-white/10 bg-slate-950/40 p-4 sm:p-6 space-y-3.5 sm:space-y-6 shadow-xl backdrop-blur-md">
          <h2 className="text-xs sm:text-sm font-semibold text-white tracking-wide uppercase border-b border-white/5 pb-2.5 sm:pb-3">
            Quick Metrics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-3.5 sm:gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="space-y-0.5 sm:space-y-1">
                <div className="text-2xl sm:text-3xl font-extrabold text-white flex items-baseline tabular-nums">
                  <span>{stat.value}</span>
                  <span className="text-violet-400 text-lg sm:text-xl font-bold ml-0.5">
                    {stat.suffix}
                  </span>
                </div>
                <div className="text-[10px] sm:text-xs text-white/75 font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 space-y-4 sm:space-y-6 text-white/75 leading-relaxed font-light text-[13px] sm:text-base">
          <p className="whitespace-pre-wrap">{bio.biography}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-2 sm:pt-4">
            <div className="p-3.5 sm:p-5 rounded-xl border border-white/5 bg-white/[0.01] space-y-1.5 sm:space-y-2">
              <h3 className="text-xs sm:text-sm font-semibold text-violet-400">
                Career Objective
              </h3>
              <p className="text-xs text-white/60 leading-relaxed">{bio.objective}</p>
            </div>
            <div className="p-3.5 sm:p-5 rounded-xl border border-white/5 bg-white/[0.01] space-y-1.5 sm:space-y-2">
              <h3 className="text-xs sm:text-sm font-semibold text-cyan-400">
                Engineering Philosophy
              </h3>
              <p className="text-xs text-white/60 leading-relaxed">
                Focusing on resilient backend &amp; system design, modular architectures, database optimization, and high-craft user interfaces.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="space-y-5 sm:space-y-8 pt-4 sm:pt-8">
        <div className="text-center md:text-left space-y-1.5 sm:space-y-2">
          <h2 className="text-lg sm:text-2xl font-bold flex items-center justify-center md:justify-start gap-2 sm:gap-2.5">
            <Milestone className="w-4 h-4 sm:w-5 sm:h-5 text-violet-400" />
            Career &amp; Academic Timeline
          </h2>
          <p className="text-xs sm:text-sm text-white/75 font-light">
            A chronological look at my engineering internship, awards, and milestones.
          </p>
        </div>

        <div className="relative border-l border-white/10 pl-4 ml-2.5 sm:pl-6 sm:ml-4 space-y-7 sm:space-y-12 py-1 sm:py-2">
          {timelineData.map((event, idx) => {
            const Icon = event.icon;
            return (
              <motion.div
                key={event.title}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="relative space-y-1.5 sm:space-y-2"
              >
                <div className="absolute -left-[29px] sm:-left-[38px] top-0.5 sm:top-1 p-1 sm:p-1.5 rounded-full bg-slate-950 border border-white/10 text-violet-400 shadow-lg">
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="text-[10px] sm:text-xs font-semibold text-violet-400 uppercase tracking-widest bg-violet-600/10 px-2 py-0.5 rounded border border-violet-500/20 w-fit">
                    {event.year}
                  </span>
                  <span className="text-[11px] sm:text-xs text-white/75 font-light">
                    {event.location}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {event.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-light">
                  {event.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
