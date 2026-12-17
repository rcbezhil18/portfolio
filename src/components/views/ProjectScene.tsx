"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Roll } from "@/components/motion/Btn";
import { Reveal, Rise } from "@/components/motion/Reveal";
import type { Project } from "@/data/curated-v1-seed";
import { shotOf, visualOf } from "@/data/project-visuals";
import { clamp, prefersStill } from "@/lib/motion/env";
import { scrub } from "@/lib/motion/scrub";

/** Where each screen swings in from: the floor, the right, the ceiling, the left. */
const WAYS = [
  { origin: "50% 100%", from: (k: number) => `translateY(${14 * k}%) rotateX(${56 * k}deg) scale(${1 - 0.16 * k})` },
  { origin: "100% 50%", from: (k: number) => `translateX(${12 * k}%) rotateY(${-54 * k}deg) scale(${1 - 0.1 * k})` },
  { origin: "50% 0%", from: (k: number) => `translateY(${-10 * k}%) rotateX(${-58 * k}deg) scale(${1 - 0.12 * k})` },
  { origin: "0% 60%", from: (k: number) => `translateX(${-12 * k}%) rotateY(${50 * k}deg) rotateZ(${-9 * k}deg) scale(${1 - 0.1 * k})` },
];

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/.*$/, "");

/**
 * One card of the project stack. The scroll swings its screen upright; then the card
 * stays put, shrinks a little and dims while the next one slides over it.
 */
export default function ProjectScene({
  project,
  index,
  light,
  last,
}: {
  project: Project;
  index: number;
  light: number;
  last?: boolean;
}) {
  const sceneRef = useRef<HTMLElement>(null);
  const v = visualOf(project);
  const shot = shotOf(project.image);
  const href = `/projects/${project.id}`;
  const way = WAYS[index % WAYS.length];

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || prefersStill()) return;
    const part = (name: string) => scene.querySelector<HTMLElement>(name)!;
    const [card, screen, picture, glow, dim] = [".scene-card", ".screen", ".screen img", ".scene-glow", ".scene-dim"].map(part);
    const { from } = WAYS[index % WAYS.length];

    const stop = scrub(scene, "through", () => {
      const r = scene.getBoundingClientRect();
      const vh = window.innerHeight;
      // Upright soon after the card has filled the screen.
      const up = clamp((vh * 0.62 - r.top) / (vh * 1.08));
      const k = Math.pow(1 - up, 1.7);
      screen.style.transform = k > 0.001 ? `perspective(1300px) ${from(k)}` : "none";
      picture.style.transform = `scale(${(1 + 0.16 * k).toFixed(4)})`;
      glow.style.opacity = (0.2 + 0.8 * up).toFixed(3);
      // The last card is never covered.
      const covered = last ? 0 : clamp((-r.top - (r.height - 2 * vh)) / vh);
      card.style.transform = covered ? `scale(${(1 - 0.09 * covered).toFixed(4)})` : "none";
      dim.style.opacity = (covered * 0.62).toFixed(3);
    });
    return stop;
  }, [index, last]);

  return (
    <article
      ref={sceneRef}
      className={`scene ${index % 2 ? "flip" : ""} ${last ? "last" : ""}`}
      data-light={light}
      style={{ "--field": v.field } as CSSProperties}
    >
      <div className="scene-pin">
        <div className="scene-card on-velvet">
          <div className="scene-glow" aria-hidden="true" />
          <Link href={href} data-morph={project.id} data-cursor="View" className="scene-frame" tabIndex={-1} aria-hidden="true">
            <div className="screen" style={{ transformOrigin: way.origin }}>
              <div className="screen-bar">
                <i />
                <i />
                <i />
                <span>{host(project.liveUrl)}</span>
              </div>
              <div className="shot" data-shot={project.id}>
                <img src={shot.src} srcSet={shot.srcSet} sizes="(max-width: 900px) 92vw, 58vw" alt="" loading="lazy" decoding="async" />
              </div>
            </div>
          </Link>
          <div className="scene-text">
            <Rise as="h2" className="d2" text={v.name} />
            <Reveal as="p" className="lede" delay={120}>
              {v.line}.
            </Reveal>
            <Reveal as="p" className="scene-tech" delay={180}>
              {project.techStack.slice(0, 4).join(", ")}
            </Reveal>
            <Reveal delay={240}>
              <Link href={href} data-morph={project.id} className="btn">
                <Roll>Read the case study</Roll>
                <ArrowRight className="go" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <div className="scene-dim" aria-hidden="true" />
        </div>
      </div>
    </article>
  );
}
