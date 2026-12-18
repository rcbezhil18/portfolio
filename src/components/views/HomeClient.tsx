"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Btn from "@/components/motion/Btn";
import CountUp from "@/components/motion/CountUp";
import { Reveal, Rise } from "@/components/motion/Reveal";
import Fill from "@/components/motion/Fill";
import ProjectScene from "@/components/views/ProjectScene";
import { CURATED_CERTIFICATES, CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { hasFinePointer, prefersStill } from "@/lib/motion/env";
import { scrub } from "@/lib/motion/scrub";

const LEADS = ["medflix", "alamaari-interiors", "signify"];

const FACTS = [
  { value: 5, what: "real-time projects", detail: "Built for real businesses, all live today.", href: "/projects" },
  { value: 2, what: "first prizes", detail: "RIT Project Expo and Cipher Carnival CTF, both in 2026.", href: "/education" },
  { value: CURATED_CERTIFICATES.length, what: "certificates", detail: "NPTEL, HackerRank, Cisco, Google and others.", href: "/certifications" },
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
      <div className="hero-stage">
        <div className="hero-beam" aria-hidden="true" />
        <div className="hero-floor" aria-hidden="true" />
        <div className="hero-man">
          <img
            src="/stage/ezhil-cutout.webp"
            srcSet="/stage/ezhil-cutout-520.webp 520w, /stage/ezhil-cutout.webp 1080w, /stage/ezhil-cutout-1610.webp 1610w"
            sizes="(max-width: 1023px) 92vw, 68vh"
            alt="Ezhilarasan M (Ezhil), developer from Sivakasi, Tamil Nadu"
            width={1610}
            height={1734}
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
      </div>
      <div className="hero-foot">
        <div className="wrap">
          <p className="hero-role">
            Full-stack developer from Sivakasi, Tamil Nadu, and a third-year Computer Science student.
          </p>
          <div className="hero-do">
            <Btn href="/projects" tone="brass" label="See my projects" icon={<ArrowRight className="go" aria-hidden="true" />} />
            <Btn href="/resume" label="Resume" />
          </div>
        </div>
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
          text="I build websites and software for businesses and colleges: online shops, an exam seating system, and an online pharmacy that won first prize."
        />
      </section>

      <section aria-label="Selected projects">
        {leads.map((project, i) => (
          <ProjectScene key={project.id} project={project} index={i} light={[0, 1, 2][i % 3]} last={i === leads.length - 1} />
        ))}
      </section>

      <section className="wrap band" aria-label="In numbers">
        <div className="facts">
          {FACTS.map((f, i) => (
            <Reveal key={f.what} delay={i * 90}>
              <Link href={f.href} className="fact">
                <span className="display fact-n">
                  <CountUp value={f.value} />
                </span>
                <b>
                  {f.what}
                  <ArrowUpRight aria-hidden="true" />
                </b>
                <span>{f.detail}</span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="facts-end">
          <Btn href="/projects" label="See all projects" icon={<ArrowRight className="go" aria-hidden="true" />} />
        </Reveal>
      </section>

      <section className="closing on-velvet" aria-labelledby="close-heading">
        <div className="wrap closing-in">
          <div>
            <Rise id="close-heading" className="d2" text="Let's work together" />
            <Reveal as="p" className="lede">
              I am open to software engineering roles, internships and freelance work.
            </Reveal>
          </div>
          <Reveal delay={100} className="closing-do">
            <Btn href="/contact" tone="brass" label="Contact me" icon={<ArrowRight className="go" aria-hidden="true" />} />
            <Btn href="https://wa.me/918754263278" target="_blank" rel="noopener noreferrer" label="WhatsApp" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
