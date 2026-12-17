"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import Btn from "@/components/motion/Btn";
import { Reveal, Rise, Rule } from "@/components/motion/Reveal";
import Fill from "@/components/motion/Fill";
import TechRun from "@/components/motion/TechRun";
import ProjectScene from "@/components/views/ProjectScene";
import { CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { HOME_FAQS } from "@/lib/seo";
import { hasFinePointer, prefersStill } from "@/lib/motion/env";
import { flipBelow } from "@/lib/motion/flip";
import { scrub } from "@/lib/motion/scrub";

const LEADS = ["medflix", "signify", "alamaari-interiors", "annapoorna-mithai"];

/** Everything the projects are built with, once each. */
const TECH = Array.from(new Set(CURATED_PROJECTS.flatMap((p) => p.techStack.map((t) => t.replace(/^(React|Next\.js) \d+$/, "$1")))));

const RESULTS = [
  {
    figure: "1st prize",
    what: "Medflix, RIT Project Expo 2026",
    detail: "An online pharmacy where a pharmacist approves every scanned prescription.",
    href: "/projects/medflix",
  },
  {
    figure: "28.5 fps",
    what: "Signify, inside a browser tab",
    detail: "97.07% accuracy on Indian signs and 99.24% on American signs, with no server.",
    href: "/projects/signify",
  },
  {
    figure: "3 reports",
    what: "ExamSeat, AJ Solutions internship",
    detail: "Seating grids, invigilator charts and hall tickets, printed from one database.",
    href: "/projects/examseat-internship",
  },
  {
    figure: "222",
    what: "LeetCode problems solved",
    detail: "70 easy, 112 medium and 40 hard, along with NPTEL certificates in Java.",
    href: "/certifications",
  },
];

function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = ref.current;
    if (!hero || prefersStill()) return;
    const set = (name: string, value: string) => hero.style.setProperty(name, value);
    const stop = scrub(hero, "through", (p) => set("--p", Math.max(0, p - 0.5).toFixed(4)));
    if (!hasFinePointer()) return stop;

    let frame = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    const tick = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      set("--mx", x.toFixed(4));
      set("--my", y.toFixed(4));
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    hero.addEventListener("pointermove", move, { passive: true });
    return () => {
      stop();
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <section ref={ref} className="hero" aria-label="Introduction">
      <div className="hero-beam" aria-hidden="true" />
      <div className="hero-floor" aria-hidden="true" />
      <div className="hero-man">
        <img
          src="/stage/ezhil-cutout.webp"
          srcSet="/stage/ezhil-cutout-520.webp 520w, /stage/ezhil-cutout.webp 805w"
          sizes="(max-width: 700px) 96vw, 62vh"
          alt="Ezhilarasan M (Ezhil), full-stack developer from Sivakasi, Tamil Nadu"
          width={805}
          height={867}
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <h1 className="hero-name">
        <span className="sr-only">Ezhilarasan M (Ezhil), full-stack developer</span>
        <span className="hero-cut" aria-hidden="true">
          <span>Ezhilarasan</span>
        </span>
      </h1>
      <div className="wrap hero-foot">
        <p className="hero-role">
          Full-stack developer from Sivakasi, Tamil Nadu. I study Computer Science at Ramco Institute of Technology and
          build live products with React, Next.js and Firebase.
        </p>
        <div className="hero-do">
          <Btn href="/projects" tone="brass" label="See the work" icon={<ArrowRight className="go" aria-hidden="true" />} />
          <Btn href="/contact?intent=hire" label="Hire me" />
          <Btn href="/resume" label="Resume" />
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-heading" className="wrap band faq">
      <Rise id="faq-heading" className="d2" text="Questions people ask" />
      <div className="faq-list">
        {HOME_FAQS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.question} className={`faq-item ${isOpen ? "open" : ""}`}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                aria-label={item.question}
                onClick={(e) => {
                  const row = e.currentTarget.parentElement;
                  const change = () => setOpen(isOpen ? null : i);
                  // Glide from the first row that changes size.
                  const rows = row?.parentElement?.children;
                  const first = rows && open !== null && open < i ? (rows[open] as HTMLElement) : row;
                  if (first) flipBelow(first, change);
                  else change();
                }}
              >
                <span className="d4 display">{item.question}</span>
                <Plus aria-hidden="true" />
              </button>
              <div id={`faq-panel-${i}`} hidden={!isOpen} className="faq-a">
                <p>{item.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function HomeClient() {
  const leads = LEADS.map((id) => CURATED_PROJECTS.find((p) => p.id === id)).filter((p) => p !== undefined);

  return (
    <>
      <Hero />

      <section className="wrap band" aria-label="What I do">
        <Fill
          className="display d3 statement"
          text="I design and build whole products: shops that take real orders, an online pharmacy that won first prize, and sign language AI that runs inside your browser."
        />
      </section>

      <section aria-label="Selected projects">
        {leads.map((project, i) => (
          <ProjectScene key={project.id} project={project} index={i} light={[0, 2, 1, 4][i % 4]} last={i === leads.length - 1} />
        ))}
        <div className="wrap scenes-end">
          <Btn href="/projects" label="All projects" icon={<ArrowRight className="go" aria-hidden="true" />} />
          <Btn href="/design" label="See them as design work" />
        </div>
      </section>

      <TechRun items={TECH} />

      <section className="wrap band" aria-labelledby="proof-heading">
        <Rise id="proof-heading" className="d2" text="Results" />
        <div className="results">
          {RESULTS.map((r) => (
            <div key={r.figure}>
              <Rule />
              <Reveal>
                <Link href={r.href} className="result">
                  <span className="display d2 result-fig">{r.figure}</span>
                  <span>
                    <b>{r.what}</b>
                    <span>{r.detail}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          ))}
          <Rule />
        </div>
      </section>

      <Faq />

      <section className="closing on-velvet" aria-labelledby="close-heading">
        <div className="wrap">
          <Rise id="close-heading" className="d1" text="Work with me" />
          <div className="closing-row">
            <Reveal as="p" className="lede">
              Open to software engineering roles, internships and freelance builds.
            </Reveal>
            <Reveal delay={100} className="flex flex-wrap gap-3">
              <Btn
                href="/contact"
                tone="brass"
                label="Start a conversation"
                icon={<ArrowRight className="go" aria-hidden="true" />}
              />
              <Btn href="https://wa.me/918754263278" target="_blank" rel="noopener noreferrer" label="WhatsApp" />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
