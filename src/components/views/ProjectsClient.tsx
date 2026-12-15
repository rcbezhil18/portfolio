"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, ExternalLink } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import { getProjects, getProjectDetailHref, type Project } from "@/lib/supabase";
import { CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { EmptyState } from "@/components/ui/EmptyState";
import MediaFrame from "@/components/ui/MediaFrame";

export default function ProjectsClient({
  initialProjects = CURATED_PROJECTS,
}: {
  initialProjects?: Project[];
}) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSearch(q);
    }
    getProjects().then((data) => {
      if (active) setProjects(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );

  const filtered = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(search.toLowerCase()) ||
      project.description.toLowerCase().includes(search.toLowerCase()) ||
      project.techStack.some((tech) => tech.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory =
      activeCategory === "All" || project.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-6 sm:space-y-12">
      <div className="text-center space-y-2 sm:space-y-3">
        <p className="text-[11px] sm:text-xs uppercase tracking-widest text-violet-400 font-bold">
          My Works
        </p>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black leading-tight">
          Engineering Projects &amp; Case Studies
        </h1>
        <p className="max-w-lg mx-auto text-xs sm:text-sm text-white/60 font-light">
          Flagship client platforms, AJ Solutions internship systems, and applied AI builds engineered by Ezhilarasan M (Ezhil).
        </p>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5 sm:gap-6 pb-1 sm:pb-4">
        <div className="flex flex-wrap justify-center md:justify-start items-center gap-1.5 sm:gap-2 py-0.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border shrink-0 ${
                activeCategory === cat
                  ? "bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-500/20"
                  : "bg-white/5 border-white/5 text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat === "Machine Learning / HealthTech" ? "ML & AI" : cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:max-w-xs flex items-center border border-white/10 rounded-full bg-slate-950/40 px-3.5 sm:px-4 py-2 text-sm">
          <Search className="w-4 h-4 text-white/40 mr-2 shrink-0" />
          <label htmlFor="project-search" className="sr-only">
            Search projects or technologies
          </label>
          <input
            id="project-search"
            type="text"
            placeholder="Search projects or tech..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-grow bg-transparent text-white placeholder-white/30 outline-none text-sm sm:text-xs"
          />
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={false}
              animate={{ opacity: 1, scale: 1, transition: { duration: 0.2, delay: Math.min(index * 0.03, 0.15) } }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
              className="group h-full flex flex-col rounded-2xl border border-white/10 bg-slate-950/40 shadow-xl overflow-hidden backdrop-blur-md glass-card"
            >
              <div className="hidden sm:block relative aspect-video w-full overflow-hidden border-b border-white/5">
                <MediaFrame
                  src={project.image || "/projects/alamaari-interiors.png"}
                  alt={`${project.title} — Built by Ezhilarasan M`}
                  containerClassName="w-full h-full"
                  className="object-cover object-top w-full h-full group-hover:scale-105 transition-transform duration-500"
                  fallbackText={project.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 pointer-events-none" />
                <span className="absolute bottom-4 left-4 text-[10px] font-semibold text-cyan-400 bg-cyan-950/80 px-2.5 py-1 rounded border border-cyan-800/30 uppercase tracking-widest">
                  {project.category}
                </span>
              </div>

              <div className="sm:hidden flex items-start gap-3 p-3.5 pb-2">
                <div className="w-24 h-20 shrink-0 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
                  <MediaFrame
                    src={project.image || "/projects/alamaari-interiors.png"}
                    alt={project.title}
                    containerClassName="w-full h-full"
                    className="object-cover object-top w-full h-full"
                    fallbackText={project.title}
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <span className="inline-block text-[9px] font-semibold text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/30 uppercase tracking-wider truncate max-w-full">
                    {project.category}
                  </span>
                  <h2 className="text-[15px] font-bold text-white leading-snug line-clamp-2">
                    {project.title}
                  </h2>
                  <p className="text-[11px] text-white/60 leading-relaxed font-light line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="px-3.5 pb-3.5 pt-1 sm:p-6 flex-grow flex flex-col justify-between space-y-3 sm:space-y-6">
                <div className="hidden sm:block space-y-3">
                  <h2 className="text-xl font-bold text-white group-hover:text-violet-400 transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-xs text-white/60 leading-relaxed font-light line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1 sm:gap-1.5 pt-1 sm:pt-2">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-medium text-white/60 bg-white/5 px-2 py-0.5 rounded border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-2.5 sm:pt-4">
                  <div className="flex gap-2.5 sm:gap-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/5 transition-colors cursor-pointer"
                        title="View GitHub Repository"
                        aria-label={`${project.title} GitHub`}
                      >
                        <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/5 transition-colors cursor-pointer"
                        title="Launch Live Demo"
                        aria-label={`${project.title} Live Site`}
                      >
                        <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </a>
                    )}
                  </div>
                  <Link
                    href={getProjectDetailHref(project.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-violet-400 hover:text-violet-300 group-hover:translate-x-0.5 transition-all py-1.5 px-2.5 rounded-lg bg-violet-600/10 sm:bg-transparent"
                  >
                    Case Study
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <EmptyState
          title="No Matching Projects"
          description="Try clearing your search term or switching back to all engineering categories."
          actionLabel="Reset Project Filters"
          onAction={() => {
            setActiveCategory("All");
            setSearch("");
          }}
        />
      )}
    </div>
  );
}
