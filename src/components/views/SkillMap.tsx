"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import { skillMap, type MapSkill, type MapWork } from "@/data/skill-proof";
import { shotOf } from "@/data/project-visuals";
import type { Skill } from "@/data/curated-v1-seed";
import { Rise } from "@/components/motion/Reveal";
import { prefersStill } from "@/lib/motion/env";

interface Wire {
  skill: string;
  work: string;
  d: string;
}

const useIsoLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** "Medflix, Signify and FACES", each a link. */
function Names({ items }: { items: { label: string; href: string }[] }) {
  return items.map((it, i) => (
    <span key={it.label}>
      {i > 0 && (i === items.length - 1 ? " and " : ", ")}
      <Link href={it.href} className="tl tl-on">
        {it.label}
      </Link>
    </span>
  ));
}

/**
 * Skills on one side, the work that proves them on the other, joined by wires.
 * Choosing either end lights up everything it is connected to.
 */
export default function SkillMap({ skills }: { skills: Skill[] }) {
  const { skills: left, works } = useMemo(() => skillMap(skills), [skills]);
  const boardRef = useRef<HTMLDivElement>(null);
  const [wires, setWires] = useState<{ w: number; h: number; list: Wire[] }>({ w: 1, h: 1, list: [] });
  const [picked, setPicked] = useState<string | null>(null);
  const [peek, setPeek] = useState<string | null>(null);
  const [seen, setSeen] = useState(false);
  const on = peek ?? picked;

  /** Wires run between the real positions of both ends. */
  const measure = useCallback(() => {
    const board = boardRef.current;
    if (!board) return;
    const box = board.getBoundingClientRect();
    const side = (sel: string, right: boolean) =>
      new Map(
        Array.from(board.querySelectorAll<HTMLElement>(sel), (el) => {
          const r = (el.querySelector("[data-end]") ?? el).getBoundingClientRect();
          return [el.dataset.id!, { x: (right ? r.left - 7 : r.right + 9) - box.left, y: r.top + r.height / 2 - box.top }];
        })
      );
    const from = side("[data-side=skill]", false);
    const to = side("[data-side=work]", true);
    const list: Wire[] = [];
    // Every wire runs level past the longest name before it bends, so none crosses the words.
    const clear = Math.max(...Array.from(from.values(), (p) => p.x));
    for (const s of left)
      for (const p of s.proof) {
        const [a, b] = [from.get(s.id), to.get(p.href)];
        if (!a || !b) continue;
        const bow = Math.max(18, (b.x - clear) * 0.55);
        list.push({ skill: s.id, work: p.href, d: `M${a.x.toFixed(1)} ${a.y.toFixed(1)}H${clear.toFixed(1)}C${(clear + bow).toFixed(1)} ${a.y.toFixed(1)} ${(b.x - bow).toFixed(1)} ${b.y.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}` });
      }
    setWires({ w: box.width, h: box.height, list });
  }, [left]);

  useIsoLayout(() => {
    measure();
    const board = boardRef.current;
    if (!board || typeof ResizeObserver === "undefined") return;
    const watch = new ResizeObserver(measure);
    watch.observe(board);
    void document.fonts?.ready.then(measure);
    return () => watch.disconnect();
  }, [measure]);

  // When the board comes into view the wires run across once, then the first skill lights up by itself.
  const first = left.find((s) => s.id === "sk-firebase")?.id ?? left[0]?.id;
  useEffect(() => {
    const board = boardRef.current;
    if (!board || !first) return;
    let timer: ReturnType<typeof setTimeout>;
    const show = () => {
      setSeen(true);
      timer = setTimeout(() => setPicked((now) => now ?? first), prefersStill() ? 0 : 1500);
    };
    if (typeof IntersectionObserver === "undefined") return show();
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        show();
      },
      { rootMargin: "0px 0px -30% 0px" }
    );
    io.observe(board);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [first]);

  const skill: MapSkill | undefined = left.find((s) => s.id === on);
  const work: MapWork | undefined = works.find((w) => w.href === on);
  const lit = new Set(
    skill ? [skill.id, ...skill.proof.map((p) => p.href)] : work ? [work.href, ...left.filter((s) => s.proof.some((p) => p.href === work.href)).map((s) => s.id)] : []
  );
  const state = (id: string) => (!on ? "" : lit.has(id) ? "lit" : "dim");
  const end = (id: string) => ({
    "data-id": id,
    "data-state": state(id),
    "aria-pressed": picked === id,
    onClick: () => {
      setPeek(null);
      setPicked(id);
    },
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setPeek(id),
    onPointerLeave: () => setPeek(null),
  });

  if (!left.length) return null;

  const projects = skill?.proof.filter((p) => p.href.startsWith("/projects/")) ?? [];
  const certs = skill?.proof.filter((p) => !p.href.startsWith("/projects/")) ?? [];

  return (
    <section className="wrap map" aria-labelledby="map-heading">
      <div className="map-side">
        <Rise id="map-heading" className="d3" text="Where I used them" />
        <div className="map-read" aria-live="polite">
          <div key={on ?? "none"} className="map-card">
            {skill ? (
              <>
                <p className="display d4">{skill.name}</p>
                {skill.note && <p className="small">{skill.note}</p>}
                <p>
                  {projects.length > 0 && (
                    <>
                      Used in <Names items={projects} />.{" "}
                    </>
                  )}
                  {certs.length > 0 && (
                    <>
                      Backed by a{" "}
                      <Link href="/certifications" className="tl tl-on">
                        certificate
                      </Link>
                      .
                    </>
                  )}
                </p>
              </>
            ) : work ? (
              <>
                <p className="display d4">{work.name}</p>
                <p className="small">{work.line}</p>
                <p>
                  <Link href={work.href} className="tl tl-on">
                    {work.image ? "Read the case study" : "See them all"} <ArrowRight aria-hidden="true" />
                  </Link>
                </p>
              </>
            ) : (
              <p className="text-mute">Choose a skill to see where it has been used, or a project to see what it took.</p>
            )}
          </div>
        </div>
      </div>

      <div ref={boardRef} className="map-board" data-seen={seen || undefined}>
        <svg viewBox={`0 0 ${wires.w} ${wires.h}`} aria-hidden="true">
          {wires.list.map((l, i) => (
            <path key={`${l.skill}${l.work}`} d={l.d} pathLength={1} className="wire" style={{ "--i": i } as CSSProperties} />
          ))}
          {on &&
            wires.list
              .filter((l) => l.skill === on || l.work === on)
              .map((l, i) => (
                <path key={`${on}${l.skill}${l.work}`} d={l.d} pathLength={1} className={`wire-on ${l.work === on ? "back" : ""}`} style={{ "--i": i } as CSSProperties} />
              ))}
        </svg>
        <div className="map-skills" role="group" aria-label="Skills">
          {left.map((s) => (
            <button key={s.id} type="button" data-side="skill" className="map-skill display" {...end(s.id)}>
              <span data-end>{s.short}</span>
            </button>
          ))}
        </div>
        <div className="map-works" role="group" aria-label="Projects and certificates">
          {works.map((w) => (
            <button key={w.href} type="button" data-side="work" className="map-work" {...end(w.href)}>
              <span className="map-pic" data-end>
                {w.image ? <img {...shotOf(w.image)} sizes="(max-width: 900px) 110px, 150px" alt="" width={360} height={225} loading="lazy" decoding="async" /> : <Award aria-hidden="true" />}
              </span>
              <span>{w.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
