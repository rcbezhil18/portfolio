"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code, Shield, Wrench, Layers, Database, CheckCircle } from "lucide-react";
import { getSkills, type Skill } from "@/lib/supabase";
import { CURATED_SKILLS } from "@/data/curated-v1-seed";
import { EmptyState } from "@/components/ui/EmptyState";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Languages: Code,
  "Frontend & UI": Layers,
  "Backend & Databases": Database,
  "AI, Cloud & QA": Shield,
  "Networking & Security": Shield,
  "Tools & Platforms": Wrench,
};

export default function SkillsClient({
  initialSkills = CURATED_SKILLS,
}: {
  initialSkills?: Skill[];
}) {
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [activeTab, setActiveTab] = useState(0);
  const [animateProgress, setAnimateProgress] = useState(true);

  useEffect(() => {
    let active = true;
    getSkills().then((data) => {
      if (active) setSkills(data);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAnimateProgress(true);
  }, [activeTab]);

  const categories = Array.from(new Set(skills.map((s) => s.category)));
  const currentCategory = categories[activeTab] || "";
  const filteredSkills = skills.filter((s) => s.category === currentCategory);

  return (
    <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-6 sm:space-y-12">
      <div className="text-center space-y-2 sm:space-y-3">
        <p className="text-[11px] sm:text-xs uppercase tracking-widest text-violet-400 font-bold">
          My Capabilities
        </p>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black">Technical Skillsets</h1>
        <p className="max-w-lg mx-auto text-xs sm:text-sm text-white/60 font-light">
          Full-stack frameworks, relational &amp; NoSQL databases, cloud architecture, and applied AI tools used by Ezhilarasan M (Ezhil).
        </p>
      </div>

      {skills.length === 0 ? (
        <EmptyState
          title="No Skills Found"
          description="Technical capability entries are not available right now."
        />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:flex sm:justify-center border-b border-white/5 pb-2.5 sm:pb-2 gap-1.5 sm:gap-4 px-0.5">
            {categories.map((cat, idx) => {
              const Icon = categoryIcons[cat] || Code;
              const isActive = idx === activeTab;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-none sm:border-b-2 text-[11px] sm:text-xs font-semibold transition-all cursor-pointer text-center ${
                    isActive
                      ? "bg-violet-600/15 sm:bg-transparent border border-violet-500/40 sm:border-0 sm:border-b-2 sm:border-violet-500 text-white font-bold"
                      : "bg-white/5 sm:bg-transparent border border-white/10 sm:border-0 sm:border-b-2 sm:border-transparent text-white/55 hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span className="truncate">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="min-h-[240px] sm:min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-6"
              >
                {filteredSkills.map((skill) => (
                  <div
                    key={skill.id}
                    className="group p-3.5 sm:p-5 rounded-2xl border border-white/10 bg-slate-950/40 hover:border-violet-500/30 transition-all flex flex-col justify-between space-y-3 sm:space-y-4 shadow-lg backdrop-blur-md"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-0.5 sm:space-y-1 min-w-0">
                        <h2 className="text-sm sm:text-base font-bold text-white group-hover:text-violet-300 transition-colors leading-snug">
                          {skill.name}
                        </h2>
                        <p className="text-[10px] text-white/75 font-light">
                          Experience: {skill.years}
                        </p>
                      </div>
                      <span className="text-[9px] sm:text-[10px] font-semibold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40 uppercase tracking-wider shrink-0">
                        {skill.status}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] text-white/75">
                        <span>Proficiency</span>
                        <span>{skill.level}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-white/5 border border-white/5 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-violet-600 to-cyan-500 rounded-full transition-[width] duration-500 ease-out"
                          style={{ width: animateProgress ? `${skill.level}%` : "0%" }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </>
      )}

      {/* Full Keyword Index in Static HTML for Search Crawlers & Screen Readers */}
      <section aria-label="Complete Skills Overview" className="pt-5 sm:pt-8 border-t border-white/5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-violet-400 shrink-0" />
            <span className="text-xs text-white/65 font-light">Structured OOP &amp; Clean Architecture</span>
          </div>
          <div className="flex items-center gap-2.5 sm:gap-3">
            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 shrink-0" />
            <span className="text-xs text-white/65 font-light">3NF PostgreSQL &amp; Atomic Firestore</span>
          </div>
          <div className="flex items-center gap-2.5 sm:gap-3">
            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 shrink-0" />
            <span className="text-xs text-white/65 font-light">Resilient APIs, Edge AI &amp; Playwright QA</span>
          </div>
        </div>
      </section>
    </div>
  );
}
