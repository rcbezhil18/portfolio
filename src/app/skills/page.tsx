"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code, Shield, Wrench, Layers, Database, CheckCircle } from "lucide-react";
import { getSkills, Skill } from "@/lib/supabase";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Languages: Code,
  "Frontend & UI": Layers,
  "Backend & Databases": Database,
  "AI, Cloud & QA": Shield,
  "Networking & Security": Shield,
  "Tools & Platforms": Wrench,
};

export default function Skills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0);
  const [animateProgress, setAnimateProgress] = useState(false);

  useEffect(() => {
    const fetchSkills = async () => {
      const data = await getSkills();
      setSkills(data);
      setLoading(false);
    };
    fetchSkills();
  }, []);

  useEffect(() => {
    // Trigger progress bar scale animation on tab switches
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAnimateProgress(false);
    const timer = setTimeout(() => setAnimateProgress(true), 100);
    return () => clearTimeout(timer);
  }, [activeTab, loading]);

  const categories = Array.from(new Set(skills.map((s) => s.category)));
  const currentCategory = categories[activeTab] || "";
  const filteredSkills = skills.filter((s) => s.category === currentCategory);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs uppercase tracking-widest text-violet-400 font-bold"
        >
          My Capabilities
        </motion.h2>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-black"
        >
          Technical Skillsets
        </motion.h1>
        <p className="max-w-md mx-auto text-sm text-white/50 font-light">
          A breakdown of languages, security practices, and tools I use to design and deploy software.
        </p>
      </div>

      {loading ? (
        <div className="py-24 text-center text-white/40 text-sm">
          Loading capabilities database...
        </div>
      ) : (
        <>
          {/* Tabs */}
          <div className="flex justify-center border-b border-white/5 pb-2 overflow-x-auto no-scrollbar gap-4">
            {categories.map((cat, idx) => {
              const Icon = categoryIcons[cat] || Code;
              const isActive = idx === activeTab;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`flex items-center gap-2 px-4 py-2.5 border-b-2 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? "border-violet-500 text-white font-bold"
                      : "border-transparent text-white/55 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Tab Panel */}
          <div className="min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
              >
                {filteredSkills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="group p-5 rounded-2xl border border-white/10 bg-slate-950/40 hover:border-violet-500/30 transition-all flex flex-col justify-between space-y-4 shadow-lg backdrop-blur-md"
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-white group-hover:text-violet-300 transition-colors">
                          {skill.name}
                        </h3>
                        <p className="text-[10px] text-white/35 font-light">Experience: {skill.years}</p>
                      </div>
                      <span className="text-[10px] font-semibold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40 uppercase tracking-widest">
                        {skill.status}
                      </span>
                    </div>

                    {/* Animated Progress Meter */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] text-white/45">
                        <span>Proficiency</span>
                        <span>{skill.level}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-white/5 border border-white/5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: animateProgress ? `${skill.level}%` : 0 }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-violet-600 to-cyan-500 rounded-full"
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

      {/* Footer Features Info */}
      <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/5">
        <div className="flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-violet-400 shrink-0" />
          <span className="text-xs text-white/60 font-light">Structured OOP Coding Logic</span>
        </div>
        <div className="flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-cyan-400 shrink-0" />
          <span className="text-xs text-white/60 font-light">Secure Database Normalization</span>
        </div>
        <div className="flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs text-white/60 font-light">Optimized Seating Allocation Systems</span>
        </div>
      </div>
    </div>
  );
}
