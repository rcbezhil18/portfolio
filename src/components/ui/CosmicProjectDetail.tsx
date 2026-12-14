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

export default function CosmicProjectDetail({ projectId }: { projectId: string }) {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getProjectById(projectId).then((res) => {
      if (active) {
        setProject(res);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [projectId]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center text-white/50 text-sm">
        Loading project case study...
      </div>
    );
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
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-xs font-semibold text-white/50 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Projects
      </Link>

      <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[21/9] w-full">
        <img
          src={project.image || "/projects/alamaari-interiors.png"}
          alt={project.title}
          className="object-cover object-top w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-[10px] font-semibold text-cyan-400 bg-cyan-950/70 px-2.5 py-0.5 rounded border border-cyan-700/40 uppercase tracking-widest">
              {project.category} · {project.timeline}
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-white">{project.title}</h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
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
              className="px-4 py-2 rounded-full bg-white/10 hover:bg-violet-600/30 border border-violet-400/30 text-xs font-semibold text-violet-200 inline-flex items-center gap-1.5 backdrop-blur-md transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-violet-400" />
              Ask AI
            </button>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-semibold text-white inline-flex items-center gap-1.5 backdrop-blur-md"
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
                className="px-4 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white inline-flex items-center gap-1.5 shadow-lg shadow-violet-500/20"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live Site
              </a>
            )}
          </div>
        </div>
      </div>

      <p className="text-base text-white/70 leading-relaxed font-light">{project.description}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl border border-white/10 bg-slate-950/40 backdrop-blur-md space-y-3">
          <h2 className="text-sm font-bold text-rose-400 flex items-center gap-2 uppercase tracking-wider">
            <AlertCircle className="w-4 h-4" />
            The Problem
          </h2>
          <p className="text-xs sm:text-sm text-white/60 leading-relaxed">{project.problem}</p>
        </div>

        <div className="p-6 rounded-2xl border border-white/10 bg-slate-950/40 backdrop-blur-md space-y-3">
          <h2 className="text-sm font-bold text-emerald-400 flex items-center gap-2 uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            Engineering Solution
          </h2>
          <p className="text-xs sm:text-sm text-white/60 leading-relaxed">{project.solution}</p>
        </div>
      </div>

      <div className="p-6 rounded-2xl border border-white/10 bg-slate-950/40 backdrop-blur-md space-y-4">
        <h2 className="text-sm font-bold text-violet-400 flex items-center gap-2 uppercase tracking-wider">
          <Code2 className="w-4 h-4" />
          System Architecture &amp; Tech Stack
        </h2>
        <p className="text-xs sm:text-sm text-white/60 leading-relaxed">{project.architecture}</p>
        <div className="flex flex-wrap gap-2 pt-2">
          {project.techStack.map((t, i) => (
            <span
              key={i}
              className="text-xs font-medium text-white/75 bg-white/5 border border-white/10 px-3 py-1 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {project.features.length > 0 && (
        <div className="p-6 rounded-2xl border border-white/10 bg-slate-950/40 backdrop-blur-md space-y-3">
          <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">Key Features</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-white/70">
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.databaseSchema && (
            <div className="p-5 rounded-2xl border border-white/10 bg-slate-950/50 space-y-2">
              <h3 className="text-xs font-bold text-cyan-400 uppercase flex items-center gap-2">
                <Database className="w-4 h-4" /> Data Schema
              </h3>
              <pre className="text-xs font-mono text-white/60 whitespace-pre-wrap leading-relaxed">
                {project.databaseSchema}
              </pre>
            </div>
          )}
          {project.flowDiagram && (
            <div className="p-5 rounded-2xl border border-white/10 bg-slate-950/50 space-y-2">
              <h3 className="text-xs font-bold text-violet-400 uppercase flex items-center gap-2">
                <GitBranch className="w-4 h-4" /> Data Flow
              </h3>
              <pre className="text-xs font-mono text-white/60 whitespace-pre-wrap leading-relaxed">
                {project.flowDiagram}
              </pre>
            </div>
          )}
        </div>
      )}

      {project.gallery.length > 1 && (
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-white/80 uppercase tracking-wider">
            Screenshots &amp; Proof
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.gallery.map((img, idx) => (
              <div key={idx} className="rounded-2xl overflow-hidden border border-white/10 bg-slate-900">
                <img
                  src={img}
                  alt={`${project.title} asset ${idx + 1}`}
                  className="w-full h-56 object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
