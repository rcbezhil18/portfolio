"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Copy, Download, ExternalLink, Mail, MessageCircle } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";
import Btn from "@/components/motion/Btn";
import CountUp from "@/components/motion/CountUp";
import { useToast } from "@/components/ui/ToastProvider";
import { CURATED_CERTIFICATES, CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { GENERAL_RESUME, GENERAL_RESUME_PDF_HREF } from "@/data/general-resume";
import { shotOf, visualOf } from "@/data/project-visuals";
import { toolName, type ChatCard } from "@/lib/chatbot";

const step = (i: number) => ({ "--i": i }) as CSSProperties;
const WHATSAPP = `${GENERAL_RESUME.phoneHref.replace("tel:+", "https://wa.me/")}?text=${encodeURIComponent("Hi Ezhil, I found you on ezhil.tech.")}`;

function ProjectCard({ id, onLeave }: { id: string; onLeave: () => void }) {
  const project = CURATED_PROJECTS.find((p) => p.id === id);
  if (!project) return null;
  const v = visualOf(project);
  return (
    <div className="ans ans-project" style={{ "--field": v.field } as CSSProperties}>
      <Link href={`/projects/${id}`} onClick={onLeave} className="ans-pic" aria-label={`${v.name} case study`}>
        <img {...shotOf(project.image)} sizes="(max-width: 560px) 92vw, 400px" alt={`${v.name} home page`} width={1280} height={800} />
      </Link>
      <div className="ans-text">
        <p className="display d4">{v.name}</p>
        <p className="small">{project.techStack.slice(0, 4).map(toolName).join(", ")}</p>
        <div className="ans-do">
          <Btn small href={project.liveUrl} target="_blank" rel="noopener noreferrer" tone="brass" label="Live site" icon={<ExternalLink className="out" aria-hidden="true" />} />
          <Btn small href={`/projects/${id}`} onClick={onLeave} label="Case study" icon={<ArrowRight className="go" aria-hidden="true" />} />
        </div>
      </div>
    </div>
  );
}

function ProjectRow({ onAsk }: { onAsk: (text: string) => void }) {
  return (
    <div className="ans-row" role="group" aria-label="Projects">
      {CURATED_PROJECTS.map((p, i) => (
        <button key={p.id} type="button" className="ans-tile" style={step(i)} onClick={() => onAsk(`Tell me about ${visualOf(p).name}`)}>
          <span className="ans-pic">
            <img {...shotOf(p.image)} sizes="190px" alt="" width={1280} height={800} loading="lazy" />
          </span>
          <b>{visualOf(p).name}</b>
          <small>{visualOf(p).line}</small>
        </button>
      ))}
    </div>
  );
}

function CertificateRow({ onLeave }: { onLeave: () => void }) {
  return (
    <>
      <div className="ans-row" role="group" aria-label="Certificates">
        {CURATED_CERTIFICATES.map((c, i) => (
          <a key={c.id} href={c.verifyUrl ?? c.downloadUrl} target="_blank" rel="noopener noreferrer" className="ans-tile cert" style={step(i)}>
            <span className="ans-pic">
              <img src={c.previewUrl} alt="" width={560} height={400} loading="lazy" />
            </span>
            <b>{c.title}</b>
            <small>{c.issuer}</small>
          </a>
        ))}
      </div>
      <Link href="/certifications" onClick={onLeave} className="tl tl-on">
        See them all <ArrowRight aria-hidden="true" />
      </Link>
    </>
  );
}

function Skills({ onLeave }: { onLeave: () => void }) {
  let n = 0;
  return (
    <div className="ans ans-skills">
      {GENERAL_RESUME.skills.slice(0, 4).map((g) => (
        <div key={g.label}>
          <p className="small">{g.label}</p>
          <ul>
            {g.items.split(/,(?![^(]*\))/).map((s) => (
              <li key={s} className="chip" style={step(n++)}>
                {toolName(s.replace(/\(.*\)/, "").trim())}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <Link href="/skills" onClick={onLeave} className="tl tl-on">
        See where he used them <ArrowRight aria-hidden="true" />
      </Link>
    </div>
  );
}

function Contact({ onLeave }: { onLeave: () => void }) {
  const { showToast } = useToast();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(GENERAL_RESUME.email);
      showToast(`Copied ${GENERAL_RESUME.email}`, "success");
    } catch {
      showToast("Copy unavailable in this browser", "error");
    }
  };
  return (
    <div className="ans ans-contact">
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={step(0)}>
        <MessageCircle aria-hidden="true" />
        <span>
          <b>WhatsApp</b>
          <small>{GENERAL_RESUME.phoneDisplay}</small>
        </span>
        <ExternalLink aria-hidden="true" />
      </a>
      <div style={step(1)}>
        <a href={`mailto:${GENERAL_RESUME.email}`}>
          <Mail aria-hidden="true" />
          <span>
            <b>Email</b>
            <small>{GENERAL_RESUME.email}</small>
          </span>
        </a>
        <button type="button" onClick={() => void copy()} aria-label="Copy the email address">
          <Copy aria-hidden="true" />
        </button>
      </div>
      <p style={step(2)}>
        {GENERAL_RESUME.links.slice(0, 2).map((l) => (
          <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={l.label}>
            {l.label === "GitHub" ? <Github /> : <Linkedin />}
          </a>
        ))}
        <Btn small href="/contact" onClick={onLeave} tone="brass" label="Contact form" icon={<ArrowRight className="go" aria-hidden="true" />} />
      </p>
    </div>
  );
}

function Resume({ onLeave }: { onLeave: () => void }) {
  return (
    <div className="ans ans-resume">
      <Link href="/resume" onClick={onLeave} className="paper" aria-label="Read the resume">
        <b>Ezhilarasan M</b>
        {["Education", "Work Experience", "Projects", "Skills"].map((t, i) => (
          <span key={t} style={step(i)}>
            {t}
            <i />
            <i />
          </span>
        ))}
      </Link>
      <div className="ans-text">
        <p className="display d4">Resume</p>
        <p className="small">One page, updated in December 2026</p>
        <div className="ans-do">
          <Btn small href={GENERAL_RESUME_PDF_HREF} download="Ezhilarasan_M_Resume_General.pdf" tone="brass" label="Download" icon={<Download aria-hidden="true" />} />
          <Btn small href="/resume" onClick={onLeave} label="Read it" icon={<ArrowRight className="go" aria-hidden="true" />} />
        </div>
      </div>
    </div>
  );
}

function Education({ onLeave }: { onLeave: () => void }) {
  const figures: [ReactNode, string][] = [
    ["3rd", "year of B.E. CSE"],
    [<CountUp key="c" value={CURATED_CERTIFICATES.length} />, "certificates"],
    ["2028", "graduation"],
  ];
  return (
    <div className="ans ans-figures">
      {figures.map(([figure, label], i) => (
        <p key={label} style={step(i)}>
          <span className="display">{figure}</span>
          <small>{label}</small>
        </p>
      ))}
      <Link href="/education" onClick={onLeave} className="tl tl-on">
        Follow his road <ArrowRight aria-hidden="true" />
      </Link>
    </div>
  );
}

function About({ onLeave }: { onLeave: () => void }) {
  return (
    <div className="ans ans-about">
      <span className="ans-pic">
        <img src="/images/ezhilarasan-portrait-900.webp" alt="Ezhilarasan M (Ezhil)" width={480} height={600} loading="lazy" />
      </span>
      <div className="ans-text">
        <p className="display d4">Ezhilarasan M</p>
        <p className="small">Developer, Sivakasi, Tamil Nadu</p>
        <div className="ans-do">
          <Btn small href="/about" onClick={onLeave} tone="brass" label="His story" icon={<ArrowRight className="go" aria-hidden="true" />} />
          <Btn small href="/resume" onClick={onLeave} label="Resume" />
        </div>
      </div>
    </div>
  );
}

/** The part of an answer that can be looked at and pressed. */
export default function AnswerCard({ card, onLeave, onAsk }: { card: ChatCard; onLeave: () => void; onAsk: (text: string) => void }) {
  switch (card.kind) {
    case "project":
      return <ProjectCard id={card.id} onLeave={onLeave} />;
    case "projects":
      return <ProjectRow onAsk={onAsk} />;
    case "certificates":
      return <CertificateRow onLeave={onLeave} />;
    case "skills":
      return <Skills onLeave={onLeave} />;
    case "contact":
      return <Contact onLeave={onLeave} />;
    case "resume":
      return <Resume onLeave={onLeave} />;
    case "education":
      return <Education onLeave={onLeave} />;
    case "about":
      return <About onLeave={onLeave} />;
  }
}
