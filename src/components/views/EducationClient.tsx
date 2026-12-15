"use client";

import { useEffect, useState } from "react";
import { GraduationCap, Calendar, MapPin, Award, CheckSquare, Target } from "lucide-react";
import { getEducation, type EducationItem } from "@/lib/supabase";
import { CURATED_EDUCATION } from "@/data/curated-v1-seed";

export default function EducationClient({
  initialEducation = CURATED_EDUCATION,
}: {
  initialEducation?: EducationItem[];
}) {
  const [education, setEducation] = useState<EducationItem[]>(initialEducation);

  useEffect(() => {
    let active = true;
    getEducation().then((data) => {
      if (active) setEducation(data);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-6 sm:space-y-12">
      <div className="text-center space-y-2 sm:space-y-3">
        <p className="text-[11px] sm:text-xs uppercase tracking-widest text-violet-400 font-bold">
          My Academic Record
        </p>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black">Education Profile</h1>
        <p className="max-w-lg mx-auto text-xs sm:text-sm text-white/60 font-light">
          Academic qualifications, Ramco Institute of Technology CSE (&apos;28) record, and scholastic achievements of Ezhilarasan M (Ezhil).
        </p>
      </div>

      <div className="space-y-5 sm:space-y-10">
        {education.map((item, idx) => {
          const courseworkList = item.coursework
            ? item.coursework.split(",").map((c) => c.trim()).filter(Boolean)
            : [];
          const achievementsList = item.achievements
            ? item.achievements.split(",").map((a) => a.trim()).filter(Boolean)
            : [];

          return (
            <div
              key={item.id || idx}
              className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl border border-white/10 bg-slate-950/40 shadow-xl backdrop-blur-md space-y-4 sm:space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 sm:gap-4 border-b border-white/5 pb-4 sm:pb-5">
                <div className="space-y-1.5 sm:space-y-2">
                  <div className="flex items-start sm:items-center gap-2">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-violet-600/15 border border-violet-500/20 text-violet-400 shrink-0 mt-0.5 sm:mt-0">
                      <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <h2 className="text-base sm:text-2xl font-bold text-white leading-snug">
                      {item.degree}
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] sm:text-xs text-white/60 font-light">
                    <span className="font-medium text-white/80">{item.institution}</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      {item.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      {item.duration}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 bg-violet-600/10 border border-violet-500/25 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl w-fit shrink-0">
                  <div className="text-left sm:text-right">
                    <div className="text-sm sm:text-lg font-extrabold text-white leading-none">
                      {item.score}
                    </div>
                    <div className="text-[9px] uppercase tracking-wider text-violet-300 font-semibold mt-1">
                      {item.scoreLabel}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 pt-1 sm:pt-2">
                {courseworkList.length > 0 && (
                  <div className="space-y-2.5 sm:space-y-4">
                    <h3 className="text-[11px] sm:text-xs uppercase font-bold tracking-widest text-violet-400 flex items-center gap-1.5">
                      <CheckSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Relevant Coursework
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-xs text-white/70 font-light">
                      {courseworkList.map((course) => (
                        <li key={course} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
                          {course}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {achievementsList.length > 0 && (
                  <div className="space-y-2.5 sm:space-y-4">
                    <h3 className="text-[11px] sm:text-xs uppercase font-bold tracking-widest text-cyan-400 flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Academic Achievements
                    </h3>
                    <ul className="space-y-2 sm:space-y-3 text-xs text-white/65 font-light">
                      {achievementsList.map((achieve) => (
                        <li key={achieve} className="flex items-start gap-2 leading-relaxed">
                          <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{achieve}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
