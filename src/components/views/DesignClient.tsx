"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { DESIGN_ONLY, PROJECT_VISUALS, shotOf, visualOf, type ProjectVisual } from "@/data/project-visuals";
import PageHead from "@/components/motion/PageHead";
import { Roll } from "@/components/motion/Btn";
import Btn from "@/components/motion/Btn";
import { Reveal, Rise, Shot } from "@/components/motion/Reveal";
import { useToast } from "@/components/ui/ToastProvider";
import { prefersStill } from "@/lib/motion/env";
import { scrub } from "@/lib/motion/scrub";

const relLum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrastRatio = (l1: number, l2: number) =>
  (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

const inkOn = (hex: string) => {
  const bg = relLum(hex);
  const darkLum = relLum("#160d1f");
  const lightLum = relLum("#f9f5ec");
  if (contrastRatio(bg, darkLum) >= 4.5 && contrastRatio(bg, darkLum) >= contrastRatio(bg, lightLum)) {
    return "#160d1f";
  }
  if (contrastRatio(bg, lightLum) >= 4.5) {
    return "#f9f5ec";
  }
  return contrastRatio(bg, 0) >= contrastRatio(bg, 1) ? "#000000" : "#ffffff";
};

interface Work {
  id: string;
  image?: string;
  liveUrl?: string;
  v: ProjectVisual;
  caseStudy: boolean;
}

const WORKS: Work[] = [
  ...CURATED_PROJECTS.map((p) => ({ id: p.id, image: p.image, liveUrl: p.liveUrl, v: visualOf(p), caseStudy: true })),
  ...DESIGN_ONLY.map((p) => ({ ...p, v: PROJECT_VISUALS[p.id], caseStudy: false })),
];

function Piece({ work, flip }: { work: Work; flip: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { showToast } = useToast();
  const { id, v, liveUrl, caseStudy } = work;
  const shot = shotOf(work.image);
  const { x, y, w, h } = v.detail;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersStill()) return;
    return scrub(el, "through", (p) => el.style.setProperty("--p", (p - 0.5).toFixed(3)));
  }, []);

  const copy = async (name: string, hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      showToast(`Copied ${name} ${hex}`, "success");
    } catch {
      showToast("Copy unavailable in this browser", "error");
    }
  };

  const picture = (
    <Shot
      src={shot.src}
      srcSet={shot.srcSet}
      sizes="(max-width: 900px) 92vw, 64vw"
      alt={`${v.name} home screen`}
      shotId={id}
    />
  );

  return (
    <section
      ref={ref}
      className={`piece on-velvet ${flip ? "flip" : ""}`}
      style={{ "--field": v.field } as CSSProperties}
      aria-label={v.name}
    >
      <div className="wrap piece-in">
        <div className="piece-title">
          <Rise className="d1" text={v.name} />
          <Reveal as="p" className="lede">
            {v.line}.
          </Reveal>
        </div>

        {caseStudy ? (
          <Link href={`/projects/${id}`} data-morph={id} data-cursor="View" className="piece-shot">
            {picture}
          </Link>
        ) : (
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" data-cursor="Visit" className="piece-shot">
            {picture}
          </a>
        )}

        <div className="piece-type">
          <Reveal className="piece-crop" style={{ aspectRatio: `${w} / ${h}` }}>
            <img
              src={shot.src}
              alt={`Close view of the lettering on ${v.name}`}
              loading="lazy"
              decoding="async"
              style={{
                width: `${(1280 / w) * 100}%`,
                transform: `translate(${(-x / 1280) * 100}%, ${(-y / 800) * 100}%)`,
              }}
            />
          </Reveal>
          <Reveal as="p">{v.typeNote}</Reveal>
        </div>

        <div className="piece-colour">
          <div className="swatches">
            {v.swatches.map((s, i) => (
              <button
                key={s.hex}
                type="button"
                className="swatch"
                style={{ background: s.hex, color: inkOn(s.hex), "--i": i } as CSSProperties}
                onClick={() => void copy(s.name, s.hex)}
                aria-label={`Copy ${s.name}, ${s.hex}`}
              >
                <span>{s.name}</span>
                <span>{s.hex}</span>
              </button>
            ))}
          </div>
          <div className="piece-note">
            <Reveal as="p">{v.colourNote}</Reveal>
            <Reveal className="flex flex-wrap gap-3" delay={80}>
              {caseStudy && (
                <Link href={`/projects/${id}`} data-morph={id} className="btn btn-sm">
                  <Roll>Case study</Roll>
                  <ArrowRight className="go" aria-hidden="true" />
                </Link>
              )}
              {liveUrl && (
                <Btn
                  small
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  label="Live site"
                  icon={<ExternalLink className="out" aria-hidden="true" />}
                />
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DesignClient() {
  return (
    <>
      <PageHead
        title="Design work"
        lede="Nine websites and apps, shown as design work: the screen, its colours and lettering, and why I chose them."
      />
      {WORKS.map((work, i) => (
        <Piece key={work.id} work={work} flip={i % 2 === 1} />
      ))}
      <section className="wrap band grid justify-items-start gap-8">
        <Rise className="d2" text="Need something designed and built?" />
        <Btn href="/contact" tone="brass" label="Tell me about it" icon={<ArrowRight className="go" aria-hidden="true" />} />
      </section>
    </>
  );
}
