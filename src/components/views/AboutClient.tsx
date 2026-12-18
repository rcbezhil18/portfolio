"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { getBio, getProjects, getCertifications, type BioData } from "@/lib/supabase";
import { CURATED_BIO, CURATED_CERTIFICATES, CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { DESIGN_ONLY } from "@/data/project-visuals";
import Btn from "@/components/motion/Btn";
import CountUp from "@/components/motion/CountUp";
import { Reveal, Rise, Shot } from "@/components/motion/Reveal";
import { prefersStill } from "@/lib/motion/env";
import { scrub } from "@/lib/motion/scrub";

const TIMELINE = [
  {
    year: "Sep to Dec 2026",
    title: "Freelance web developer",
    location: "Remote, India",
    description:
      "Built five live websites: Alamaari Interiors, Annapoorna Mithai, Crackers Falls, RBK Agencies and Amirtham.",
  },
  {
    year: "Jul and Sep 2026",
    title: "Two first prizes",
    location: "Ramco Institute of Technology",
    description: "First place in the Cipher Carnival CTF, then first prize at the Project Expo for Medflix.",
  },
  {
    year: "Jun 2026",
    title: "Intern, AJ Solutions",
    location: "Sivakasi, Tamil Nadu",
    description: "Built ExamSeat, which arranges exam hall seating and prints the charts and hall tickets.",
  },
  {
    year: "2024 to 2028",
    title: "B.E. Computer Science and Engineering",
    location: "Ramco Institute of Technology, Rajapalayam",
    description: "Now in my third year.",
  },
  {
    year: "2024",
    title: "Higher Secondary Certificate (HSC)",
    location: "Tamil Nadu State Board",
    description: "Computer Science, Physics, Chemistry and Mathematics.",
  },
];

function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersStill()) return;
    el.style.setProperty("--p", "0");
    return scrub(el, "through", () => {
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.72 - r.top) / r.height;
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
    });
  }, []);
  return (
    <ol ref={ref} className="timeline">
      {TIMELINE.map((e) => (
        <Reveal as="li" key={e.title}>
          <p className="display d4 text-brass">{e.year}</p>
          <div>
            <h3 className="display d3">{e.title}</h3>
            <p className="small">{e.location}</p>
            <p>{e.description}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

export default function AboutClient({
  initialBio = CURATED_BIO,
  initialProjectsCount = CURATED_PROJECTS.length,
  initialCertsCount = CURATED_CERTIFICATES.length,
}: {
  initialBio?: BioData;
  initialProjectsCount?: number;
  initialCertsCount?: number;
}) {
  const [bio, setBio] = useState<BioData>(initialBio);
  const [projectsCount, setProjectsCount] = useState(initialProjectsCount);
  const [certsCount, setCertsCount] = useState(initialCertsCount);

  useEffect(() => {
    let active = true;
    Promise.all([getBio(), getProjects(), getCertifications()]).then(([bioData, projects, certs]) => {
      if (!active) return;
      setBio(bioData);
      setProjectsCount(projects.length);
      setCertsCount(certs.length);
    });
    return () => {
      active = false;
    };
  }, []);

  const [opening, ...rest] = bio.biography.split(/\n\s*\n/);
  const stats = [
    { value: projectsCount + DESIGN_ONLY.length, label: "live projects" },
    { value: 5, label: "for real businesses" },
    { value: 2, label: "first prizes" },
    { value: certsCount, label: "certificates" },
  ];

  return (
    <>
      <section className="wrap page-top page-head about-top">
        <div className="about-words">
          <Rise as="h1" className="d1" text="About me" />
          <Reveal as="p" className="lede" delay={160}>
            {opening}
          </Reveal>
          {rest.map((p, i) => (
            <Reveal as="p" key={p.slice(0, 24)} delay={240 + i * 80}>
              {p}
            </Reveal>
          ))}
        </div>
        <Shot
          eager
          className="about-photo"
          src="/images/ezhilarasan-portrait.webp"
          srcSet="/images/ezhilarasan-portrait-900.webp 900w, /images/ezhilarasan-portrait.webp 1600w"
          sizes="(max-width: 900px) 92vw, 48vw"
          alt="Portrait of Ezhilarasan M (Ezhil)"
        />
      </section>

      <section className="stats on-velvet" aria-label="In numbers">
        <div className="wrap">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <p className="display d1">
                <CountUp value={s.value} />
              </p>
              <p>{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap band" aria-labelledby="timeline-heading">
        <Rise id="timeline-heading" className="d2" text="How I got here" />
        <Timeline />
        <Reveal className="flex flex-wrap gap-3 pt-12">
          <Btn href="/resume" tone="brass" label="My resume" icon={<ArrowRight className="go" aria-hidden="true" />} />
          <Btn href="/contact" label="Contact me" />
        </Reveal>
      </section>
    </>
  );
}
