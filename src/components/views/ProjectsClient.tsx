"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ExternalLink, Search } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import { getProjects, getProjectDetailHref, type Project } from "@/lib/supabase";
import { CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { hasRepo, shotOf, visualOf } from "@/data/project-visuals";
import { EmptyState } from "@/components/ui/EmptyState";
import PageHead from "@/components/motion/PageHead";
import { Shot } from "@/components/motion/Reveal";
import Tabs from "@/components/motion/Tabs";

const SHORT: Record<string, string> = {
  "AI and Machine Learning": "AI and ML",
  "Full Stack Development": "Full stack",
  "College Software": "For colleges",
};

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
    const q = new URLSearchParams(window.location.search).get("q");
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

  const term = search.trim().toLowerCase();
  const filtered = projects.filter((project) => {
    const matchesSearch =
      !term ||
      project.title.toLowerCase().includes(term) ||
      project.description.toLowerCase().includes(term) ||
      project.techStack.some((tech) => tech.toLowerCase().includes(term));
    return matchesSearch && (activeCategory === "All" || project.category === activeCategory);
  });

  return (
    <>
      <PageHead
        title="Projects and case studies"
        lede="Client websites, college software and AI projects by Ezhilarasan M (Ezhil). All of them are live, so you can try them."
      />

      <div className="wrap filter-row">
        <Tabs
          id="projects"
          label="Filter projects by category"
          value={activeCategory}
          onChange={setActiveCategory}
          items={categories.map((c) => ({ value: c, label: SHORT[c] ?? c }))}
        />
        <div className="search">
          <Search className="h-5 w-5 text-mute" aria-hidden="true" />
          <label htmlFor="project-search" className="sr-only">
            Search projects or technologies
          </label>
          <input
            id="project-search"
            type="text"
            placeholder="Search projects or tech..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="work-list">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((project, index) => {
            const v = visualOf(project);
            const shot = shotOf(project.image || "/projects/alamaari-interiors.png");
            const href = getProjectDetailHref(project.id);
            return (
              <motion.article
                key={project.id}
                layout="position"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
                transition={{ duration: 0.45, ease: [0.3, 0.7, 0.2, 1] }}
                className={`work ${index % 2 ? "flip" : ""}`}
                style={{ "--field": v.field } as CSSProperties}
              >
                <span className="work-field" aria-hidden="true" />
                <div className="wrap work-in">
                  <Link
                    href={href}
                    data-morph={project.id}
                    data-cursor="View"
                    className="work-shot"
                    aria-label={`${v.name} case study`}
                  >
                    <Shot
                      src={shot.src}
                      srcSet={shot.srcSet}
                      sizes="(max-width: 900px) 92vw, 56vw"
                      alt={`${v.name} home page, built by Ezhilarasan M`}
                      shotId={project.id}
                      eager={index === 0}
                    />
                  </Link>
                  <div className="work-text">
                    <p className="small">
                      {SHORT[project.category] ?? project.category}, {project.timeline}
                    </p>
                    <h2 className="display d2">{v.name}</h2>
                    <p>{v.line}.</p>
                    <p className="small">{project.tags.slice(0, 5).join(", ")}</p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
                      <Link href={href} data-morph={project.id} className="tl tl-on font-semibold">
                        Case study <ArrowRight aria-hidden="true" />
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="icon-btn"
                          title="Open the live site"
                          aria-label={`${v.name} live site`}
                        >
                          <ExternalLink aria-hidden="true" />
                        </a>
                      )}
                      {hasRepo(project.githubUrl) && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="icon-btn"
                          title="GitHub"
                          aria-label={`${v.name} on GitHub`}
                        >
                          <Github />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="wrap">
          <EmptyState
            title="No Matching Projects"
            description="Try clearing your search term or switching back to all categories."
            actionLabel="Reset Project Filters"
            onAction={() => {
              setActiveCategory("All");
              setSearch("");
            }}
          />
        </div>
      )}
    </>
  );
}
