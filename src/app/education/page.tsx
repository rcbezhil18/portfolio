"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, Award, CheckSquare, Target } from "lucide-react";
import { getEducation, EducationItem } from "@/lib/supabase";

export default function Education() {
  const [education, setEducation] = useState<EducationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEducation = async () => {
      const data = await getEducation();
      setEducation(data);
      setLoading(false);
    };
    fetchEducation();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs uppercase tracking-widest text-violet-400 font-bold"
        >
          My Academic Record
        </motion.h2>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-black"
        >
          Education Profile
        </motion.h1>
        <p className="max-w-md mx-auto text-sm text-white/50 font-light">
          A summary of my academic qualifications, scholastic highlights, and engineering credentials.
        </p>
      </div>

      {loading ? (
        <div className="py-24 text-center text-white/40 text-sm">
          Loading academic records...
        </div>
      ) : (
        /* Main Education Grid */
        <div className="space-y-10">
          {education.map((item, idx) => {
            const courseworkList = item.coursework
              ? item.coursework.split(",").map((c) => c.trim()).filter(Boolean)
              : [];
            const achievementsList = item.achievements
              ? item.achievements.split(",").map((a) => a.trim()).filter(Boolean)
              : [];

            return (
              <motion.div
                key={item.id || idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 sm:p-8 rounded-3xl border border-white/10 bg-slate-950/40 shadow-xl backdrop-blur-md space-y-6"
              >
                {/* Header info */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-white/5 pb-5">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="p-2 rounded-xl bg-violet-600/15 border border-violet-500/20 text-violet-400">
                        <GraduationCap className="w-5 h-5" />
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                        {item.degree}
                      </h2>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-white/55 font-light">
                      <span className="font-medium text-white/70">{item.institution}</span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.duration}
                      </span>
                    </div>
                  </div>

                  {/* Score display */}
                  <div className="flex items-center gap-3 bg-violet-600/10 border border-violet-500/25 px-4 py-2.5 rounded-2xl w-fit">
                    <div className="text-right">
                      <div className="text-lg font-extrabold text-white leading-none">{item.score}</div>
                      <div className="text-[9px] uppercase tracking-wider text-violet-300 font-semibold mt-1">
                        {item.scoreLabel}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Coursework & Achievements details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                  {/* Coursework column */}
                  {courseworkList.length > 0 && (
                    <div className="space-y-4">
                      <h3 className="text-xs uppercase font-bold tracking-widest text-violet-400 flex items-center gap-1.5">
                        <CheckSquare className="w-4 h-4" />
                        Relevant Coursework
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/70 font-light">
                        {courseworkList.map((course, cIdx) => (
                          <li key={cIdx} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
                            {course}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Achievements column */}
                  {achievementsList.length > 0 && (
                    <div className="space-y-4">
                      <h3 className="text-xs uppercase font-bold tracking-widest text-cyan-400 flex items-center gap-1.5">
                        <Target className="w-4 h-4" />
                        Academic Achievements
                      </h3>
                      <ul className="space-y-3 text-xs text-white/60 font-light">
                        {achievementsList.map((achieve, aIdx) => (
                          <li key={aIdx} className="flex items-start gap-2 leading-relaxed">
                            <Award className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{achieve}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
