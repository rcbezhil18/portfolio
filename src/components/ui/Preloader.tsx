"use client";

import { useEffect, useRef, useState } from "react";
import Curtain from "@/components/motion/Curtain";
import { canAnimate, prefersStill, setStage } from "@/lib/motion/env";
import { CURTAIN_ART, TOTAL, curtainOf, opening, warm } from "@/lib/motion/curtain";
import { lightOf } from "@/lib/motion/light";
import { lockScroll } from "@/lib/motion/scroll";

type Phase = "loading" | "opening" | "done";

const FIRST_VISIT_MIN = 480;
const PATIENCE = 2800;
/** A second load in the same session gets a quick version. */
const QUICK = 800;

/**
 * Opening night. The pearl curtain hangs closed while fonts and the first pictures
 * load, is drawn up and tied at the sides for a breath, then leaves the stage.
 */
export default function Preloader() {
  const [phase, setPhase] = useState<Phase>("loading");
  const rootRef = useRef<HTMLDivElement>(null);
  const clothRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const root = rootRef.current;
    const cloth = clothRef.current;
    if (!root || !cloth) return;

    html.dataset.curtainReady = "1";
    const still = prefersStill();
    const again = html.dataset.visit === "again";
    const unlock = lockScroll();
    const timers: ReturnType<typeof setTimeout>[] = [];
    let stopped = false;
    let frame = 0;

    const curtain = curtainOf(cloth, { light: lightOf(), glow: 0.6 });
    const overlays: Animation[] = [];

    const finish = () => {
      if (stopped) return;
      unlock();
      setStage("open");
      setPhase("done");
    };

    const part = () => {
      setPhase("opening");
      try {
        sessionStorage.setItem("ezhil-curtain", "1");
      } catch {
        // Storage unavailable
      }
      if (still || !canAnimate()) {
        if (canAnimate()) {
          root.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, fill: "forwards" });
        }
        setStage("open");
        timers.push(setTimeout(finish, 240));
        return;
      }

      const length = again ? QUICK : TOTAL;
      const rate = length / TOTAL;
      const add = (name: string, frames: Keyframe[], from: number, to: number, easing: string) => {
        const el = root.querySelector(`.${name}`);
        if (el) overlays.push(el.animate(frames, { delay: from * rate, duration: (to - from) * rate, fill: "both", easing }));
      };
      add("brand", [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-34px)" }], 0, 360, "cubic-bezier(.5,0,.8,.4)");
      add("shade", [{ opacity: 1 }, { opacity: 0 }], 60, 560, "ease-in");
      add("house", [{ opacity: 1 }, { opacity: 0 }], 220, 620, "linear");
      add("wash", [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0.55, offset: 0.45 }, { opacity: 0 }], 200, 1900, "linear");
      add("valance", [{ transform: "none" }, { transform: "translateY(-16px)" }], 1900, TOTAL, "ease-in");
      timers.push(setTimeout(() => setStage("open"), 820 * rate));
      void curtain.play(opening, length).then(finish);
    };

    // Real readiness: fonts, the cloth itself, and pictures the page marked as urgent.
    const urgent = Array.from(document.querySelectorAll<HTMLImageElement>('main img[loading="eager"]'));
    const jobs: Promise<unknown>[] = [
      document.fonts?.ready ?? Promise.resolve(),
      // Once the moving cloth is ready it takes the still picture's place.
      ...(still ? [] : [warm().then((ok) => void (ok && !stopped && curtain.show(0)))]),
      ...(typeof Image.prototype.decode === "function"
        ? [
            ...CURTAIN_ART.slice(window.innerWidth < 640 ? 1 : 0)
              .slice(0, 1)
              .map((src) => {
                const img = new Image();
                img.src = src;
                return img.decode().catch(() => {});
              }),
            ...urgent.map((img) => img.decode().catch(() => {})),
          ]
        : []),
    ];
    let ready = 0;
    let want = 0.12;
    jobs.forEach((job) =>
      job.then(() => {
        ready += 1;
        want = 0.12 + 0.88 * (ready / jobs.length);
      })
    );
    timers.push(setTimeout(() => (want = 1), PATIENCE));

    const floor = still || again ? 60 : FIRST_VISIT_MIN;
    const start = performance.now();
    let have = 0.04;
    const tick = () => {
      if (stopped) return;
      const goal = Math.min(want, (performance.now() - start) / floor);
      have += (goal - have) * (again ? 0.5 : 0.22);
      if (goal >= 1 && have > 0.985) have = 1;
      const pct = Math.round(have * 100);
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${have.toFixed(3)})`;
      if (textRef.current) textRef.current.textContent = `${pct}%`;
      barRef.current?.setAttribute("aria-valuenow", String(pct));
      if (have < 1) frame = requestAnimationFrame(tick);
      else part();
    };
    frame = requestAnimationFrame(tick);

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      overlays.forEach((a) => a.cancel());
      curtain.stop();
      unlock();
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      ref={rootRef}
      data-preloader="true"
      data-preloader-state={phase}
      role="dialog"
      aria-modal="true"
      aria-label="Loading Ezhilarasan portfolio"
      className="pre"
      style={{ pointerEvents: phase === "opening" ? "none" : undefined }}
    >
      <div className="house" />
      <div className="wash" />
      <Curtain ref={clothRef} />
      <div className="shade" />
      <div className="valance" />
      <div className="brand">
        <svg viewBox="4 8 66 59" aria-hidden="true">
          <path
            d="M37 10H68L62 21H36L30.8 31H57L51 42H24.4L8.2 51 28.5 16C30.2 12.2 33 10 37 10ZM20 54H43L37 65H8C5.3 65 4.8 62.3 6.2 61.5Z"
            fill="currentColor"
          />
          <path d="M46.5 54H61.5L55.5 65H40.5Z" fill="#7c4dff" />
        </svg>
        <b>EZHILARASAN</b>
        <div
          ref={barRef}
          className="load"
          role="progressbar"
          aria-label="Portfolio loading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={4}
        >
          <div>
            <i ref={fillRef} />
          </div>
          <span ref={textRef}>4%</span>
        </div>
      </div>
    </div>
  );
}
