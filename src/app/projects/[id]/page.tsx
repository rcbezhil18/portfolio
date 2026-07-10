import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Github, ExternalLink, Code2, Database, GitBranch, AlertCircle, Sparkles } from "lucide-react";
import { getProjectById, getProjects } from "@/lib/supabase";

interface PageProps {
  params: Promise<{ id: string }>;
}

// Generate static routes for the project case studies
export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({
    id: p.id
  }));
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">
      {/* Back Button */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-xs font-semibold text-white/50 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Projects
      </Link>

      {/* Case Study Header Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[21/9] w-full">
        <img
          src={project.image || "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80"}
          alt={project.title}
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-[10px] font-semibold text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/40 uppercase tracking-widest">
              {project.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white">{project.title}</h1>
          </div>
          <div className="flex gap-3 shrink-0">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
            >
              <Github className="w-3.5 h-3.5" />
              Source Code
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-violet-500/25"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          </div>
        </div>
      </div>

      {/* Grid: Overview, Problem & Solution */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Main Details (Span 2) */}
        <div className="md:col-span-2 space-y-8">
          <div className="space-y-3">
            <h2 className="text-xl font-bold border-b border-white/5 pb-2">Project Overview</h2>
            <p className="text-sm text-white/70 leading-relaxed font-light">{project.description}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2 p-5 rounded-2xl border border-red-500/10 bg-red-950/5">
              <h3 className="text-xs uppercase font-bold tracking-widest text-red-400 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                The Problem
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">{project.problem}</p>
            </div>
            <div className="space-y-2 p-5 rounded-2xl border border-emerald-500/10 bg-emerald-950/5">
              <h3 className="text-xs uppercase font-bold tracking-widest text-emerald-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                The Solution
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">{project.solution}</p>
            </div>
          </div>

          {/* Project features */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold border-b border-white/5 pb-2">Core Features</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/70 font-light list-disc list-inside">
              {project.features.map((feature, fIdx) => (
                <li key={fIdx} className="leading-relaxed">
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Info Sidebar */}
        <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-6 space-y-6 shadow-xl backdrop-blur-md">
          <div>
            <h3 className="text-[10px] uppercase tracking-wider text-white/40 font-semibold mb-2">Timeline</h3>
            <p className="text-sm text-white font-medium">{project.timeline}</p>
          </div>
          <div>
            <h3 className="text-[10px] uppercase tracking-wider text-white/40 font-semibold mb-2">Technologies Used</h3>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech, tIdx) => (
                <span
                  key={tIdx}
                  className="text-[10px] font-semibold text-violet-300 bg-violet-950/30 px-2 py-0.5 rounded border border-violet-900/35"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-[10px] uppercase tracking-wider text-white/40 font-semibold mb-2">Roles</h3>
            <p className="text-xs text-white/60 font-light">Lead Engineer, Database Architect, Designer</p>
          </div>
        </div>
      </div>

      {/* Image Gallery carousel */}
      {project.gallery && project.gallery.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xl font-bold border-b border-white/5 pb-2">Screenshots & Visuals</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.gallery.map((img, imgIdx) => (
              <div key={imgIdx} className="relative aspect-video rounded-xl overflow-hidden border border-white/5 bg-slate-900">
                <img src={img} alt={`Screenshot ${imgIdx + 1}`} className="object-cover w-full h-full" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Technical Deep Dive Panel */}
      <div className="space-y-6">
        <h2 className="text-2xl font-black text-white">Technical Deep Dive</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Architecture visualizer block */}
          <div className="p-5 rounded-2xl border border-white/10 bg-slate-950/40 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-violet-400" />
              System Architecture Flow
            </h3>
            <p className="text-xs text-white/50 leading-relaxed font-light">{project.architecture}</p>
            {project.flowDiagram && (
              <div className="p-3 bg-slate-900/60 rounded-lg border border-white/5 text-[10px] font-mono text-cyan-300 whitespace-pre-wrap leading-relaxed">
                {project.flowDiagram}
              </div>
            )}
          </div>

          {/* Database Schema block */}
          <div className="p-5 rounded-2xl border border-white/10 bg-slate-950/40 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" />
              Database Design Schemas
            </h3>
            <p className="text-xs text-white/50 leading-relaxed font-light">
              Relational schemas structured to minimize redundancy and guarantee transaction safety:
            </p>
            {project.databaseSchema && (
              <div className="p-3 bg-slate-900/60 rounded-lg border border-white/5 text-[10px] font-mono text-violet-300 whitespace-pre-wrap leading-relaxed">
                {project.databaseSchema.split("|").map((line, idx) => (
                  <div key={idx} className="py-0.5">
                    {line.trim()}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Challenges & Learnings */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl border border-white/10 bg-slate-950/20 space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Code2 className="w-4 h-4 text-rose-400" />
            Hurdles Overcome
          </h3>
          <p className="text-xs text-white/60 leading-relaxed font-light">{project.challenges}</p>
        </div>
        <div className="p-5 rounded-2xl border border-white/10 bg-slate-950/20 space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            Learning Outcomes
          </h3>
          <ul className="text-xs text-white/60 leading-relaxed font-light list-disc list-inside space-y-1">
            {project.learningOutcomes.map((lo, idx) => (
              <li key={idx}>{lo}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Future Enhancements */}
      <div className="p-5 rounded-2xl border border-white/10 bg-violet-600/5 space-y-2">
        <h3 className="text-sm font-bold text-violet-400">Future Scope & Scale</h3>
        <p className="text-xs text-white/60 leading-relaxed font-light">{project.futureScope}</p>
      </div>
    </div>
  );
}
