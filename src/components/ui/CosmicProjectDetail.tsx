"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import { getProjectById, getProjectDetailHref, type Project } from "@/lib/supabase";
import { CURATED_GALLERY, CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { hasRepo, kindOf, shotOf, visualOf } from "@/data/project-visuals";
import { buildProjectFocusContext } from "@/lib/ai-context";
import { ProjectDetailSkeleton } from "@/components/ui/Skeleton";
import Btn from "@/components/motion/Btn";
import { Reveal, Rise, Rule, Shot } from "@/components/motion/Reveal";
import FlowDiagram from "@/components/views/FlowDiagram";

function Chapter({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="chapter">
      <Rule />
      <div className="chapter-in">
        <Rise className="d3" text={title} />
        <div className="chapter-body">{children}</div>
      </div>
    </section>
  );
}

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
    return (
      <div className="page-top">
        <ProjectDetailSkeleton />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="wrap page-top band grid justify-items-start gap-6">
        <h1 className="display d2">Case study not found</h1>
        <p className="lede">This project may have been renamed or removed.</p>
        <Btn href="/projects" tone="brass" label="Back to projects" icon={<ArrowRight className="go" />} />
      </div>
    );
  }

  const v = visualOf(project);
  const shot = shotOf(project.image || "/projects/alamaari-interiors.png");
  const at = CURATED_PROJECTS.findIndex((p) => p.id === project.id);
  const next = CURATED_PROJECTS[(at + 1) % CURATED_PROJECTS.length];
  const nextV = visualOf(next);
  const nextShot = shotOf(next.image);
  const proof = project.gallery.filter((g) => g !== project.image);

  return (
    <article className="case" style={{ "--field": v.field } as CSSProperties}>
      <header className="case-head on-velvet">
        <div className="wrap">
          <Link href="/projects" data-morph={project.id} className="tl">
            <ArrowLeft aria-hidden="true" /> All projects
          </Link>
          <Rise as="h1" className="d1" text={v.name} />
          <div className="case-meta">
            <Reveal as="p" className="lede" delay={160}>
              {project.description}
            </Reveal>
            <Reveal delay={240} className="case-do">
              <p className="small">
                {kindOf(project.category)}, {project.timeline}
              </p>
              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <Btn
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tone="brass"
                    label="Live site"
                    icon={<ExternalLink className="out" aria-hidden="true" />}
                  />
                )}
                {hasRepo(project.githubUrl) && (
                  <Btn
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    label="Code"
                    icon={<Github />}
                  />
                )}
                <Btn
                  label="Ask AI"
                  icon={<Sparkles aria-hidden="true" />}
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("ezhil:open-ai", {
                        detail: {
                          prompt: `Explain how ${v.name} works, in simple words`,
                          projectFocus: buildProjectFocusContext(project),
                        },
                      })
                    )
                  }
                />
              </div>
            </Reveal>
          </div>
        </div>
        <div className="case-shot">
          <Shot
            plain
            eager
            src={shot.src}
            srcSet={shot.srcSet}
            sizes="(max-width: 1480px) 100vw, 1300px"
            alt={`${v.name} home page, built by Ezhilarasan M`}
            shotId={project.id}
          />
        </div>
      </header>

      <div className="wrap case-body">
        <Chapter title="The problem">
          <Reveal as="p" className="case-big">
            {project.problem}
          </Reveal>
        </Chapter>

        <Chapter title="What I built">
          <Reveal as="p" className="case-big">
            {project.solution}
          </Reveal>
          {project.features.length > 0 && (
            <ul className="case-list">
              {project.features.map((f, i) => (
                <Reveal as="li" key={f} delay={i * 60}>
                  {f}
                </Reveal>
              ))}
            </ul>
          )}
        </Chapter>

        <Chapter title="How it works">
          <Reveal as="p">{project.architecture}</Reveal>
          <Reveal className="flex flex-wrap gap-2" delay={80}>
            {project.techStack.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </Reveal>
        </Chapter>

        {project.flowDiagram && (
          <section className="case-wide">
            <Rise className="d3" text="Step by step" />
            <FlowDiagram flow={project.flowDiagram} />
          </section>
        )}

        {project.challenges && (
          <Chapter title="The hard part">
            <Reveal as="p" className="case-big">
              {project.challenges}
            </Reveal>
            {project.learningOutcomes?.length > 0 && (
              <ul className="case-list">
                {project.learningOutcomes.map((f, i) => (
                  <Reveal as="li" key={f} delay={i * 60}>
                    {f}
                  </Reveal>
                ))}
              </ul>
            )}
          </Chapter>
        )}

        {proof.length > 0 && (
          <Chapter title="Proof">
            {proof.map((img, i) => (
              <Shot
                key={img}
                className="proof"
                look="stairs"
                src={shotOf(img).src}
                alt={CURATED_GALLERY.find((g) => g.imageUrl === img)?.title ?? `${v.name}, supporting image ${i + 1}`}
              />
            ))}
          </Chapter>
        )}
      </div>

      {next && next.id !== project.id && (
        <Link
          href={getProjectDetailHref(next.id)}
          data-morph={next.id}
          data-cursor="Next"
          className="case-next on-velvet"
          style={{ "--field": nextV.field } as CSSProperties}
        >
          <div className="wrap">
            <div>
              <span className="small">Next project</span>
              <span className="display d1">{nextV.name}</span>
            </div>
            <Shot src={nextShot.src} srcSet={nextShot.srcSet} sizes="(max-width: 900px) 92vw, 42vw" alt="" shotId={next.id} />
          </div>
        </Link>
      )}
    </article>
  );
}
