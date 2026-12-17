"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getEducation, type EducationItem } from "@/lib/supabase";
import { CURATED_EDUCATION } from "@/data/curated-v1-seed";
import { MILESTONES, type Milestone } from "@/data/milestones";
import Btn from "@/components/motion/Btn";
import PageHead from "@/components/motion/PageHead";
import { Reveal, Rise, Shot } from "@/components/motion/Reveal";
import { clamp, prefersStill } from "@/lib/motion/env";
import { scrub } from "@/lib/motion/scrub";

const list = (text?: string) =>
  (text ?? "")
    .split(/,(?![^(]*\))/)
    .map((s) => s.trim())
    .filter(Boolean);

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
/** "Aug 2024 - May 2028" starts at "2024-08", and "2024 - 2028" at "2024-00". */
function startOf(duration: string) {
  const m = /([a-z]{3})[a-z]*\s+(\d{4})|(\d{4})/i.exec(duration);
  if (!m) return "0000-00";
  return m[2] ? `${m[2]}-${String(MONTHS.indexOf(m[1].toLowerCase()) + 1).padStart(2, "0")}` : `${m[3]}-00`;
}

interface Stop extends Milestone {
  figure?: string;
  figureLabel?: string;
  subjects?: string[];
  points?: string[];
}

function stopsOf(education: EducationItem[]): Stop[] {
  const schools = education.map((e): Stop => ({
    at: startOf(e.duration),
    when: e.duration.replace(/\s*[-–]\s*/, " to "),
    title: e.degree,
    place: `${e.institution}, ${e.location}`,
    text: "",
    figure: e.score,
    figureLabel: e.scoreLabel,
    subjects: list(e.coursework),
    // The contest and the expo have stops of their own.
    points: list(e.achievements).filter((a) => !/\bCTF\b|Project Expo/.test(a)),
  }));
  return [...schools, ...MILESTONES].sort((a, b) => a.at.localeCompare(b.at));
}

const monthsOf = (at: string) => {
  const [y, m] = at.split("-").map(Number);
  return y * 12 + m;
};

/** A road that winds from school to today, drawn as the visitor scrolls. */
function Path({ stops }: { stops: Stop[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const [base, ahead, lit] = Array.from(el.querySelectorAll("path"));
    const head = el.querySelector<HTMLElement>(".path-head")!;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".stop"));
    let nodes: { x: number; y: number }[] = [];
    /** Length along the road for evenly spaced heights. */
    let table: { y: number; l: number; x: number }[] = [];
    let end = 0;
    let total = 1;

    const draw = () => {
      const box = el.getBoundingClientRect();
      const still = prefersStill();
      const y = still ? end : clamp(window.innerHeight * 0.64 - box.top, 0, end);
      const row = table.find((t) => t.y >= y) ?? table[table.length - 1];
      if (!row) return;
      lit.style.strokeDasharray = `${row.l} ${total}`;
      head.style.transform = `translate(${row.x}px, ${row.y}px)`;
      const here = y >= end - 1;
      head.toggleAttribute("data-here", here);
      items.forEach((it, i) => it.toggleAttribute("data-lit", nodes[i].y <= y + 2));
    };

    const measure = () => {
      const box = el.getBoundingClientRect();
      nodes = items.map((it) => {
        const r = it.querySelector(".stop-dot")!.getBoundingClientRect();
        return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
      });
      const step = (a: { x: number; y: number }, b: { x: number; y: number }) => {
        const my = (a.y + b.y) / 2;
        return `C${a.x} ${my} ${b.x} ${my} ${b.x} ${b.y}`;
      };
      const from = { x: nodes[0].x, y: 0 };
      const past = stops.filter((s) => !s.ahead).length;
      let d = `M${from.x} 0L${nodes[0].x} ${nodes[0].y}`;
      for (let i = 1; i < past; i++) d += step(nodes[i - 1], nodes[i]);
      base.setAttribute("d", d);
      const last = nodes[past - 1];
      const next = nodes[past];
      ahead.setAttribute("d", next ? `M${last.x} ${last.y}${step(last, next)}` : "");
      lit.setAttribute("d", next ? d + step(last, next) : d);
      total = lit.getTotalLength();
      table = [];
      for (let i = 0; i <= 320; i++) {
        const l = (total * i) / 320;
        const p = lit.getPointAtLength(l);
        table.push({ y: p.y, l, x: p.x });
      }
      // The road is drawn as far as today, part of the way to the next stop. Where the cards
      // fill the width, "Today" waits for the space below the last one.
      const now = new Date();
      const [a, b] = [monthsOf(stops[past - 1].at), monthsOf(stops[past]?.at ?? "9999-01")];
      const gone = clamp((now.getFullYear() * 12 + now.getMonth() + 1 - a) / (b - a), 0.12, 0.9);
      const card = items[past - 1].querySelector(".stop-card")!.getBoundingClientRect();
      const narrow = window.matchMedia("(max-width: 900px)").matches;
      end = !next ? last.y : narrow ? card.bottom - box.top + (next.y - (card.bottom - box.top)) * 0.42 : last.y + (next.y - last.y) * gone;
      head.toggleAttribute("data-left", !narrow && past % 2 === 0);
      draw();
    };

    measure();
    const watch = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    watch?.observe(el);
    const stop = prefersStill() ? () => {} : scrub(el, "through", draw);
    return () => {
      watch?.disconnect();
      stop();
    };
  }, [stops]);

  return (
    <div ref={ref} className="wrap path">
      <svg aria-hidden="true">
        <path className="path-base" />
        <path className="path-ahead" />
        <path className="path-lit" />
      </svg>
      <p className="path-head" aria-hidden="true">
        <span>Today</span>
      </p>
      <ol>
        {stops.map((s, i) => (
          <li key={`${s.at}${s.title}`} className={`stop ${i % 2 ? "right" : "left"} ${s.ahead ? "ahead" : ""}`}>
            <i className="stop-dot" aria-hidden="true" />
            <div className="stop-card">
              <Reveal as="p" className="display d4 text-brass">
                {s.when}
              </Reveal>
              <Rise className="d3" text={s.title} />
              {s.place && (
                <Reveal as="p" className="small">
                  {s.place}
                </Reveal>
              )}
              {s.figure && (
                <Reveal as="p" className="stop-figure">
                  <span className="display">{s.figure}</span> <span className="small">{s.figureLabel}</span>
                </Reveal>
              )}
              {s.text && <Reveal as="p">{s.text}</Reveal>}
              {s.image && <Shot look="stairs" className="stop-pic" src={s.image} alt={s.alt} />}
              {!!s.subjects?.length && (
                <Reveal>
                  <h3 className="font-semibold">Coursework</h3>
                  <p className="flex flex-wrap gap-2 pt-3">
                    {s.subjects.map((c) => (
                      <span key={c} className="chip">
                        {c}
                      </span>
                    ))}
                  </p>
                </Reveal>
              )}
              {!!s.points?.length && (
                <Reveal>
                  <h3 className="font-semibold">Along the way</h3>
                  <ul className="case-list">
                    {s.points.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </Reveal>
              )}
              {s.href && (
                <Reveal as="p">
                  <Link href={s.href} className="tl tl-on">
                    {s.link} <ArrowRight aria-hidden="true" />
                  </Link>
                </Reveal>
              )}
              {s.ahead && (
                <Reveal className="flex flex-wrap gap-3 pt-2">
                  <Btn href="/contact?intent=hire" tone="brass" label="Hire me" icon={<ArrowRight className="go" aria-hidden="true" />} />
                  <Btn href="/resume" label="Resume" />
                </Reveal>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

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

  const stops = useMemo(() => stopsOf(education), [education]);

  return (
    <>
      <PageHead
        title="Education"
        lede="Computer Science and Engineering at Ramco Institute of Technology, Rajapalayam, and what happened along the way."
      />
      <Path stops={stops} />
    </>
  );
}
