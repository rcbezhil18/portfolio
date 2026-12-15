"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type PreloaderPhase = "loading" | "opening" | "fading" | "done";

const LUXURY_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

/**
 * Luxury ivory-and-lavender CSS silk split-curtain preloader for EZHILARASAN.
 * Tracks real document/font/image readiness cleanly and parts symmetrically from center.
 */
export default function Preloader() {
  const [phase, setPhase] = useState<PreloaderPhase>("loading");
  const [progress, setProgress] = useState(14);
  const [reducedMotion, setReducedMotion] = useState(false);

  const targetRef = useRef(28);
  const assetsReadyRef = useRef(false);
  const minElapsedRef = useRef(false);
  const startedAtRef = useRef(0);

  useEffect(() => {
    const mq =
      typeof window !== "undefined" && typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    const isReduced = Boolean(mq?.matches);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReducedMotion(isReduced);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    startedAtRef.current = performance.now();

    let cancelled = false;
    let rafId = 0;
    let openTimer: ReturnType<typeof setTimeout> | undefined;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let doneTimer: ReturnType<typeof setTimeout> | undefined;

    const bumpTarget = (next: number) => {
      targetRef.current = Math.max(targetRef.current, Math.min(100, next));
    };

    const markAssetsComplete = () => {
      assetsReadyRef.current = true;
      if (minElapsedRef.current) {
        bumpTarget(100);
      } else {
        bumpTarget(92);
      }
    };

    // 1. Track WebFont readiness
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) bumpTarget(52);
      });
    } else {
      bumpTarget(52);
    }

    // 2. Track DOM interactive state & window load + critical inline images
    if (document.readyState === "complete") {
      bumpTarget(78);
    } else if (document.readyState === "interactive") {
      bumpTarget(64);
    }

    const waitImagesAndLoad = () => {
      const imgs = Array.from(document.images || []);
      if (imgs.length === 0) {
        markAssetsComplete();
        return;
      }
      let settled = 0;
      const total = imgs.length;
      const onAsset = () => {
        settled += 1;
        const pct = 72 + Math.round((settled / total) * 20);
        bumpTarget(Math.min(92, pct));
        if (settled >= total) {
          markAssetsComplete();
        }
      };
      for (const img of imgs) {
        if (img.complete) {
          onAsset();
        } else {
          img.addEventListener("load", onAsset, { once: true });
          img.addEventListener("error", onAsset, { once: true });
        }
      }
    };

    const onWindowLoad = () => {
      waitImagesAndLoad();
    };

    if (document.readyState === "complete") {
      waitImagesAndLoad();
    } else {
      window.addEventListener("load", onWindowLoad, { once: true });
    }

    // Minimum graceful intro visibility (~720ms, or 180ms reduced motion) + hard fallback cap
    const minTimer = setTimeout(() => {
      if (cancelled) return;
      minElapsedRef.current = true;
      if (assetsReadyRef.current) {
        bumpTarget(100);
      }
    }, isReduced ? 180 : 720);

    const maxWaitTimer = setTimeout(() => {
      if (!cancelled) {
        minElapsedRef.current = true;
        markAssetsComplete();
      }
    }, isReduced ? 450 : 2800);

    let current = 14;
    let sequenceStarted = false;

    const tick = () => {
      if (cancelled) return;

      // Gentle creep toward 92% while waiting on slower external assets so bar never freezes
      if (!assetsReadyRef.current && targetRef.current < 90) {
        const elapsed = performance.now() - startedAtRef.current;
        targetRef.current = Math.max(targetRef.current, Math.min(90, 20 + elapsed * 0.032));
      }

      const diff = targetRef.current - current;
      current = diff < 0.35 ? targetRef.current : current + diff * (isReduced ? 0.35 : 0.14);
      const rounded = Math.min(100, Math.round(current));
      setProgress(rounded);

      if (rounded >= 100 && !sequenceStarted) {
        sequenceStarted = true;
        setPhase("opening");
        openTimer = setTimeout(() => {
          if (cancelled) return;
          setPhase("fading");
          document.body.style.overflow = prevOverflow;
          fadeTimer = setTimeout(() => {
            if (!cancelled) setPhase("done");
          }, isReduced ? 180 : 340);
        }, isReduced ? 140 : 780);
        return;
      }

      if (!sequenceStarted) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("load", onWindowLoad);
      cancelAnimationFrame(rafId);
      clearTimeout(minTimer);
      clearTimeout(maxWaitTimer);
      if (openTimer) clearTimeout(openTimer);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  const isOpening = phase === "opening" || phase === "fading";
  const isFading = phase === "fading";
  const curtainTransition = reducedMotion
    ? { duration: 0.2, ease: "easeOut" as const }
    : { duration: 0.86, ease: LUXURY_EASE };
  const drapeParallaxTransition = reducedMotion
    ? { duration: 0.2, ease: "easeOut" as const }
    : { duration: 0.94, ease: LUXURY_EASE };

  return (
    <div
      data-preloader="true"
      data-preloader-state={phase}
      role="dialog"
      aria-modal="true"
      aria-label="Loading Ezhilarasan portfolio"
      className={`fixed inset-0 z-[9999] overflow-hidden select-none transition-opacity duration-300 ease-out ${
        isFading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Deep Midnight-Violet Stage Backdrop (dissolves cleanly as curtains part to reveal live portfolio between them) */}
      <div
        aria-hidden="true"
        className={`preloader-stage-bg absolute inset-0 transition-opacity duration-500 ease-out ${
          isOpening ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Left Silk Curtain Panel (Rich indigo-violet pleats parting toward left edge) */}
      <motion.div
        data-curtain="left"
        initial={{ x: "0%" }}
        animate={isOpening && !reducedMotion ? { x: "-104%" } : { x: "0%" }}
        transition={curtainTransition}
        className="silk-curtain-left fixed top-0 left-0 bottom-0 w-1/2 z-20 will-change-transform overflow-hidden"
      >
        <motion.div
          aria-hidden="true"
          initial={{ x: "0%", skewX: 0 }}
          animate={isOpening && !reducedMotion ? { x: "-10%", skewX: -2.5 } : { x: "0%", skewX: 0 }}
          transition={drapeParallaxTransition}
          className="silk-drape-fold-left absolute inset-0 pointer-events-none"
        />
        {/* Crisp Violet-Cyan Specular Rim Lighting at the parting seam */}
        <div
          aria-hidden="true"
          className={`absolute top-0 right-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-violet-300 to-cyan-300/85 transition-opacity duration-300 ${
            isOpening ? "opacity-100" : "opacity-20"
          }`}
        />
      </motion.div>

      {/* Right Silk Curtain Panel (Rich indigo-violet pleats parting toward right edge) */}
      <motion.div
        data-curtain="right"
        initial={{ x: "0%" }}
        animate={isOpening && !reducedMotion ? { x: "104%" } : { x: "0%" }}
        transition={curtainTransition}
        className="silk-curtain-right fixed top-0 right-0 bottom-0 w-1/2 z-20 will-change-transform overflow-hidden"
      >
        <motion.div
          aria-hidden="true"
          initial={{ x: "0%", skewX: 0 }}
          animate={isOpening && !reducedMotion ? { x: "10%", skewX: 2.5 } : { x: "0%", skewX: 0 }}
          transition={drapeParallaxTransition}
          className="silk-drape-fold-right absolute inset-0 pointer-events-none"
        />
        {/* Crisp Violet-Cyan Specular Rim Lighting at the parting seam */}
        <div
          aria-hidden="true"
          className={`absolute top-0 left-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-violet-300 to-cyan-300/85 transition-opacity duration-300 ${
            isOpening ? "opacity-100" : "opacity-20"
          }`}
        />
      </motion.div>

      {/* Center Luxury Brand Stack (Visible at 0ms, steps aside softly as curtains sweep open onto the live site) */}
      <motion.div
        initial={false}
        animate={isOpening ? { opacity: 0, scale: 0.96 } : { opacity: 1, scale: 1 }}
        transition={{ duration: reducedMotion ? 0.14 : 0.32, ease: "easeOut" }}
        className="relative z-30 h-full w-full flex flex-col items-center justify-center px-5 text-center pointer-events-none"
      >
        {/* Subtle dark radial contrast halo behind Logo/Name so drapes remain clearly visible */}
        <div
          aria-hidden="true"
          className="absolute -z-10 w-[320px] h-[250px] sm:w-[480px] sm:h-[310px] rounded-full bg-[#040612]/65 blur-2xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -z-10 w-64 h-64 sm:w-88 sm:h-88 rounded-full bg-[#8B5CF6]/25 blur-3xl pointer-events-none"
        />

        {/* A. High-Contrast Pearl & Violet-Cyan E Monogram Logo */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reducedMotion ? 0.12 : 0.28, ease: LUXURY_EASE }}
          className="relative z-10 mb-5 sm:mb-6 drop-shadow-[0_10px_28px_rgba(139,92,246,0.45)]"
        >
          <svg
            width="64"
            height="60"
            viewBox="0 0 80 76"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Ezhilarasan E Monogram"
            className="w-14 h-13 sm:w-16 sm:h-15"
          >
            <defs>
              <linearGradient id="monogramPearl" x1="12" y1="8" x2="66" y2="66" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#DDD6FE" />
              </linearGradient>
              <linearGradient id="monogramAccent" x1="40" y1="54" x2="62" y2="66" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
            {/* Clean Collinear Slanted Upper Stem + Top Bar + Middle Bar with Crisp Diagonal Slash */}
            <path
              d="M 37 10 H 68 L 62 21 H 36 L 30.8 31 H 57 L 51 42 H 24.4 L 8.2 51 L 28.5 16 C 30.2 12.2 33 10 37 10 Z"
              fill="url(#monogramPearl)"
            />
            {/* Lower Slanted Foot + Signature Violet-Cyan Accent Tip */}
            <path
              d="M 20 54 H 43 L 37 65 H 8 C 5.3 65 4.8 62.3 6.2 61.5 L 20 54 Z"
              fill="url(#monogramPearl)"
            />
            <path
              d="M 46.5 54 H 61.5 L 55.5 65 H 40.5 L 46.5 54 Z"
              fill="url(#monogramAccent)"
            />
          </svg>
        </motion.div>

        {/* B. Name — ALL CAPS Bold High-Contrast Luxury Typography */}
        <motion.h1
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.12 : 0.3, ease: LUXURY_EASE }}
          className="relative z-10 text-2xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-[0.22em] sm:tracking-[0.28em] text-white pl-[0.22em] sm:pl-[0.28em] whitespace-nowrap drop-shadow-[0_4px_20px_rgba(2,6,23,0.9)]"
        >
          EZHILARASAN
        </motion.h1>

        {/* C. Developer Symbol Centered Between Thin Horizontal Divider Lines */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: reducedMotion ? 0.12 : 0.28, ease: LUXURY_EASE }}
          className="relative z-10 flex items-center justify-center gap-3.5 sm:gap-5 w-48 sm:w-64 my-4 sm:my-5"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-violet-300/65" />
          <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-cyan-300">
            &lt;/&gt;
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-violet-300/65" />
        </motion.div>

        {/* D. Slim Rounded Loading Progress Bar + Inline Percentage + Micro Label */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.12 : 0.28, ease: LUXURY_EASE }}
          className="relative z-10 flex flex-col items-center gap-2.5 w-full max-w-[270px] sm:max-w-[330px]"
        >
          <div className="flex items-center gap-3 w-full">
            <div
              role="progressbar"
              aria-label="Portfolio loading progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              className="relative flex-1 h-1.5 rounded-full bg-white/15 overflow-hidden border border-white/10 shadow-[0_0_16px_rgba(139,92,246,0.28)]"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400 shadow-[0_0_14px_rgba(167,139,250,0.65)] transition-[width] duration-150 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs font-semibold tabular-nums text-white w-9 text-right shrink-0">
              {progress}%
            </span>
          </div>

          <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.28em] text-slate-200 pl-[0.28em]">
            LOADING PORTFOLIO
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
