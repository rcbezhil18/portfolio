"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  Code2,
  Database,
  GitBranch,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import { getProjectById, type Project } from "@/lib/supabase";
import { buildProjectFocusContext } from "@/lib/ai-context";
import { ProjectDetailSkeleton } from "@/components/ui/Skeleton";
import MediaFrame from "@/components/ui/MediaFrame";

export default function CosmicProjectDetail({
  projectId,
  initialProject = null,
}: {
  projectId: string;
  initialProject?: Project | null;
}) {
  const [project, setProject] = useState<Project | null>(initialProject);
  const [loading, setLoading] = useState(!initialProject);

  useEffect(() => {
    let active = true;
    getProjectById(projectId).then((res) => {
      if (active) {
        if (res) setProject(res);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [projectId]);

  if (loading) {
    return <ProjectDetailSkeleton />;
  }

  if (!project) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center space-y-5">
        <h1 className="text-3xl font-black text-white">Case Study Not Found</h1>
        <p className="text-sm text-white/50">
          The requested project identifier could not be resolved.
        </p>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet-600 text-white text-xs font-semibold hover:bg-violet-500 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-5 sm:py-12 space-y-6 sm:space-y-12">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 sm:gap-2 text-xs font-semibold text-white/55 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Projects
      </Link>

      <div data-banner-overlay="true" className="relative sm:rounded-3xl sm:overflow-hidden sm:border sm:border-white/10">
        <div className="relative rounded-2xl sm:rounded-none overflow-hidden border border-white/10 sm:border-0 aspect-video sm:aspect-[21/9] w-full bg-slate-900">
          <MediaFrame
            src={project.image || "/projects/alamaari-interiors.png"}
            alt={project.title}
            containerClassName="w-full h-full"
            className="object-cover object-top w-full h-full"
            fallbackText={project.title}
          />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent pointer-events-none" />
        </div>

        <div className="pt-3.5 sm:pt-0 sm:absolute sm:bottom-6 sm:left-6 sm:right-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-4">
          <div className="space-y-1.5">
            <span className="inline-block text-[10px] font-semibold text-cyan-400 bg-cyan-950/70 px-2.5 py-0.5 rounded border border-cyan-700/40 uppercase tracking-wider sm:tracking-widest">
              {project.category} · {project.timeline}
            </span>
            <h1 className="text-xl sm:text-4xl font-black text-white leading-snug">{project.title}</h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent("ezhil:open-ai", {
                    detail: {
                      prompt: `Explain the architecture, database design, and engineering trade-offs behind ${project.title}`,
                      projectFocus: buildProjectFocusContext(project),
                    },
                  })
                )
              }
              className="px-3.5 sm:px-4 py-2 rounded-full bg-violet-600/20 sm:bg-white/10 hover:bg-violet-600/30 border border-violet-400/30 text-xs font-semibold text-violet-200 inline-flex items-center gap-1.5 backdrop-blur-md transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-violet-400" />
              Ask AI
            </button>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 sm:px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 sm:border-white/10 text-xs font-semibold text-white inline-flex items-center gap-1.5 backdrop-blur-md"
              >
                <Github className="w-3.5 h-3.5" />
                Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 sm:px-4 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white inline-flex items-center gap-1.5 shadow-md sm:shadow-lg shadow-violet-500/20"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live Site
              </a>
            )}
          </div>
        </div>
      </div>

      <p className="text-[13px] sm:text-base text-white/75 leading-relaxed font-light">{project.description}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div className="p-4 sm:p-6 rounded-2xl border border-white/10 bg-slate-950/40 backdrop-blur-md space-y-2 sm:space-y-3">
          <h2 className="text-xs sm:text-sm font-bold text-rose-400 flex items-center gap-2 uppercase tracking-wider">
            <AlertCircle className="w-4 h-4" />
            The Problem
          </h2>
          <p className="text-xs sm:text-sm text-white/65 leading-relaxed">{project.problem}</p>
        </div>

        <div className="p-4 sm:p-6 rounded-2xl border border-white/10 bg-slate-950/40 backdrop-blur-md space-y-2 sm:space-y-3">
          <h2 className="text-xs sm:text-sm font-bold text-emerald-400 flex items-center gap-2 uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            Engineering Solution
          </h2>
          <p className="text-xs sm:text-sm text-white/65 leading-relaxed">{project.solution}</p>
        </div>
      </div>

      <div className="p-4 sm:p-6 rounded-2xl border border-white/10 bg-slate-950/40 backdrop-blur-md space-y-3 sm:space-y-4">
        <h2 className="text-xs sm:text-sm font-bold text-violet-400 flex items-center gap-2 uppercase tracking-wider">
          <Code2 className="w-4 h-4" />
          System Architecture &amp; Tech Stack
        </h2>
        <p className="text-xs sm:text-sm text-white/65 leading-relaxed">{project.architecture}</p>
        <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1 sm:pt-2">
          {project.techStack.map((t, i) => (
            <span
              key={i}
              className="text-[11px] sm:text-xs font-medium text-white/75 bg-white/5 border border-white/10 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {project.features.length > 0 && (
        <div className="p-4 sm:p-6 rounded-2xl border border-white/10 bg-slate-950/40 backdrop-blur-md space-y-2.5 sm:space-y-3">
          <h2 className="text-xs sm:text-sm font-bold text-cyan-400 uppercase tracking-wider">Key Features</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-xs sm:text-sm text-white/75">
            {project.features.map((f, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {(project.databaseSchema || project.flowDiagram) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {project.databaseSchema && (
            <div className="p-4 sm:p-5 rounded-2xl border border-white/10 bg-slate-950/50 space-y-2">
              <h3 className="text-xs font-bold text-cyan-400 uppercase flex items-center gap-2">
                <Database className="w-4 h-4" /> Data Schema
              </h3>
              <pre className="text-[11px] sm:text-xs font-mono text-white/65 whitespace-pre-wrap leading-relaxed p-2.5 overflow-x-auto">
                {project.databaseSchema}
              </pre>
            </div>
          )}
          {project.flowDiagram && (
            <div className="p-4 sm:p-5 rounded-2xl border border-white/10 bg-slate-950/50 space-y-2">
              <h3 className="text-xs font-bold text-violet-400 uppercase flex items-center gap-2">
                <GitBranch className="w-4 h-4" /> Data Flow
              </h3>
              <pre className="text-[11px] sm:text-xs font-mono text-white/65 whitespace-pre-wrap leading-relaxed p-2.5 overflow-x-auto">
                {project.flowDiagram}
              </pre>
            </div>
          )}
        </div>
      )}

      {project.gallery.length > 1 && (
        <div className="space-y-3">
          <h2 className="text-xs sm:text-sm font-bold text-white/80 uppercase tracking-wider">
            Screenshots &amp; Proof
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {project.gallery.map((img, idx) => (
              <div key={idx} className="rounded-2xl overflow-hidden border border-white/10 bg-slate-900">
                <img
                  src={img}
                  alt={`${project.title} asset ${idx + 1}`}
                  className="w-full h-44 sm:h-56 object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
