"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { DESIGN_ONLY, PROJECT_VISUALS, shotOf, visualOf, type ProjectVisual } from "@/data/project-visuals";
import PageHead from "@/components/motion/PageHead";
import { Shot } from "@/components/motion/Reveal";
import { useToast } from "@/components/ui/ToastProvider";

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

function Look({ work, index }: { work: Work; index: number }) {
  const { showToast } = useToast();
  const { id, v, liveUrl, caseStudy } = work;
  const shot = shotOf(work.image);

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
      sizes="(max-width: 760px) 92vw, (max-width: 1099px) 46vw, 31vw"
      alt={`${v.name} home screen`}
      shotId={id}
      delay={(index % 3) * 90}
      eager={index < 3}
    />
  );

  return (
    <article className="look">
      {caseStudy ? (
        <Link href={`/projects/${id}`} data-morph={id} data-cursor="View" aria-label={`${v.name} case study`}>
          {picture}
        </Link>
      ) : (
        <a href={liveUrl} target="_blank" rel="noopener noreferrer" data-cursor="Visit" aria-label={`${v.name} live site`}>
          {picture}
        </a>
      )}
      <div className="look-top">
        <div>
          <h2 className="display d3">{v.name}</h2>
          <p className="small">{v.line}.</p>
        </div>
        <div className="look-go">
          {caseStudy && (
            <Link href={`/projects/${id}`} data-morph={id} className="icon-btn" title="Case study" aria-label={`Read about ${v.name}`}>
              <ArrowRight aria-hidden="true" />
            </Link>
          )}
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="icon-btn" title="Open the live site" aria-label={`Open ${v.name}`}>
              <ExternalLink aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
      <div className="swatches">
        {v.swatches.map((s) => (
          <button
            key={s.hex}
            type="button"
            className="swatch"
            style={{ background: s.hex, color: inkOn(s.hex) }}
            onClick={() => void copy(s.name, s.hex)}
            aria-label={`Copy ${s.name}, ${s.hex}`}
          >
            <span>{s.hex}</span>
          </button>
        ))}
      </div>
      <p>{v.colourNote}</p>
    </article>
  );
}

export default function DesignClient() {
  return (
    <>
      <PageHead
        title="Design"
        lede="I also design the screens I build. These are the nine live sites, with the colours each one uses."
      />
      <div className="wrap looks">
        {WORKS.map((work, i) => (
          <Look key={work.id} work={work} index={i} />
        ))}
      </div>
    </>
  );
}
