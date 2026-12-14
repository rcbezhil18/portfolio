"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Award, GraduationCap, Milestone } from "lucide-react";
import { getBio, getProjects, getCertifications, BioData } from "@/lib/supabase";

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
    description: "3rd Year CSE undergraduate maintaining 7.57 CGPA, building full-stack platforms, relational/Firestore databases, and edge computer vision.",
    icon: GraduationCap
  },
  {
    year: "Jun 2026",
    title: "Full-Stack Development Intern — AJ Solutions",
    location: "Sivakasi, Tamil Nadu",
    description: "Engineered and shipped ExamSeat with React, Node/Express, PostgreSQL, cohort-alternating allocation logic, and 3 PDFKit engines.",
    icon: Award
  },
  {
    year: "2026",
    title: "1st Prize — RIT Project Expo & CTF Winner",
    location: "Rajapalayam, Tamil Nadu",
    description: "Awarded 1st Prize for Medflix (Gemini Vision OCR + Schedule-H pharmacy platform) and Cipher Carnival CTF First Place.",
    icon: Award
  },
  {
    year: "2022 - 2024",
    title: "Higher Secondary School Certificate (12th Grade)",
    location: "Tamil Nadu State Board",
    description: "Completed secondary education focusing on Computer Science, Physics, Chemistry, and Mathematics with 84.5% aggregate.",
    icon: Milestone
  }
];

export default function About() {
  const [bio, setBio] = useState<BioData | null>(null);
  const [projectsCount, setProjectsCount] = useState(0);
  const [certsCount, setCertsCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);

  const stats: StatItem[] = [
    { value: projectsCount, suffix: "+", label: "Major Builds" },
    { value: 222, suffix: "+", label: "LeetCode Solved" },
    { value: bio ? parseFloat(bio.gpaValue) : 7.57, suffix: "", label: "Academic CGPA" },
    { value: certsCount, suffix: "+", label: "Major Credentials" }
  ];

  useEffect(() => {
    const fetchData = async () => {
      const bioData = await getBio();
      const projects = await getProjects();
      const certs = await getCertifications();

      setBio(bioData);
      setProjectsCount(projects.length);
      setCertsCount(certs.length);
      setLoading(false);
    };
    fetchData();
  }, []);

  // Count animation simulation on page load
  useEffect(() => {
    if (loading || !bio) return;

    const intervals = stats.map((stat, idx) => {
      const increment = Math.ceil(stat.value / 40);
      return setInterval(() => {
        setCounts((prev) => {
          const next = [...prev];
          if (next[idx] < stat.value) {
            next[idx] = Math.min(next[idx] + increment, stat.value);
          }
          return next;
        });
      }, 30);
    });

    return () => intervals.forEach((int) => clearInterval(int));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, bio, projectsCount, certsCount]);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-16">
      {/* Page Header */}
      <div className="text-center space-y-3">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs uppercase tracking-widest text-violet-400 font-bold"
        >
          My Journey
        </motion.h2>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-black"
        >
          About Ezhilarasan M
        </motion.h1>
      </div>

      {loading ? (
        <div className="py-24 text-center text-white/40 text-sm">
          Loading biography profile...
        </div>
      ) : (
        /* Intro Grid */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Biography (Span 2) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className="md:col-span-2 space-y-6 text-white/70 leading-relaxed font-light text-base"
          >
            <p className="whitespace-pre-wrap">
              {bio?.biography}
            </p>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-5 rounded-xl border border-white/5 bg-white/[0.01] space-y-2">
                <h3 className="text-sm font-semibold text-violet-400">Career Objective</h3>
                <p className="text-xs text-white/50 leading-relaxed">
                  {bio?.objective}
                </p>
              </div>
              <div className="p-5 rounded-xl border border-white/5 bg-white/[0.01] space-y-2">
                <h3 className="text-sm font-semibold text-cyan-400">Philosophy</h3>
                <p className="text-xs text-white/50 leading-relaxed">
                  Focusing on logical problem solving, modular architectures, database optimization, and high performance computing systems.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Quick Stats Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, delay: 0.08 }}
            className="rounded-2xl border border-white/10 bg-slate-950/40 p-6 space-y-6 shadow-xl backdrop-blur-md"
          >
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase border-b border-white/5 pb-3">
              Quick Metrics
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-1 gap-6">
              {stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-3xl font-extrabold text-white flex items-baseline">
                    <span>{counts[idx]}</span>
                    <span className="text-violet-400 text-xl font-bold ml-0.5">{stat.suffix}</span>
                  </div>
                  <div className="text-xs text-white/40 font-medium uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Timeline Section */}
      <div className="space-y-8 pt-8">
        <div className="text-center md:text-left space-y-2">
          <h2 className="text-2xl font-bold flex items-center justify-center md:justify-start gap-2.5">
            <Milestone className="w-5 h-5 text-violet-400" />
            Career & Academic Timeline
          </h2>
          <p className="text-sm text-white/40 font-light">
            A chronological look at my training, highlights, and milestones.
          </p>
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-white/10 pl-6 ml-4 space-y-12 py-2">
          {timelineData.map((event, idx) => {
            const Icon = event.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative space-y-2"
              >
                {/* Timeline Dot Icon */}
                <div className="absolute -left-[38px] top-1 p-1.5 rounded-full bg-slate-950 border border-white/10 text-violet-400 shadow-lg">
                  <Icon className="w-4 h-4" />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                  <span className="text-xs font-semibold text-violet-400 uppercase tracking-widest bg-violet-600/10 px-2 py-0.5 rounded border border-violet-500/20 w-fit">
                    {event.year}
                  </span>
                  <span className="text-xs text-white/35 font-light">{event.location}</span>
                </div>

                <h3 className="text-lg font-bold text-white leading-snug">{event.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed font-light">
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
