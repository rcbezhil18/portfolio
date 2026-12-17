"use client";

import { useEffect, useRef } from "react";
import { canAnimate, hasFinePointer, prefersStill } from "@/lib/motion/env";

/**
 * Touch of every control, handled once for the whole site:
 * ripples from the press point, buttons that lean toward the pointer,
 * and the brass cursor ring.
 */
export default function Feel() {
  const ringRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersStill() || !canAnimate()) return;

    const ripple = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(".btn, .icon-btn");
      if (!el) return;
      const box = el.getBoundingClientRect();
      const dot = document.createElement("span");
      dot.className = "ripple";
      dot.style.left = `${e.clientX - box.left}px`;
      dot.style.top = `${e.clientY - box.top}px`;
      el.appendChild(dot);
      dot.animate(
        [
          { transform: "scale(0)", opacity: 0.35 },
          { transform: `scale(${Math.max(box.width, box.height) / 4})`, opacity: 0 },
        ],
        { duration: 600, easing: "cubic-bezier(0.2, 0.6, 0.3, 1)" }
      ).onfinish = () => dot.remove();
    };
    document.addEventListener("pointerdown", ripple, { passive: true });

    const ring = ringRef.current;
    if (!hasFinePointer() || !ring) {
      return () => document.removeEventListener("pointerdown", ripple);
    }

    let x = -100;
    let y = -100;
    let rx = x;
    let ry = y;
    let frame = 0;
    let leaning: HTMLElement | null = null;

    const settle = () => {
      if (leaning) leaning.style.translate = "";
      leaning = null;
    };
    const tick = () => {
      rx += (x - rx) * 0.22;
      ry += (y - ry) * 0.22;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      frame = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      x = e.clientX;
      y = e.clientY;
      if (!ring.classList.contains("on")) {
        rx = x;
        ry = y;
        ring.classList.add("on");
      }
      if (!frame) frame = requestAnimationFrame(tick);

      const target = e.target as Element | null;
      const lean = target?.closest<HTMLElement>(".btn, .icon-btn") ?? null;
      if (lean !== leaning) settle();
      if (lean) {
        const b = lean.getBoundingClientRect();
        const dx = ((x - b.left) / b.width - 0.5) * 16;
        const dy = ((y - b.top) / b.height - 0.5) * 10;
        lean.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
        leaning = lean;
      }
    };
    const over = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const word = target?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor;
      if (word && wordRef.current) wordRef.current.textContent = word;
      ring.classList.toggle("say", Boolean(word));
      ring.classList.toggle("hot", !word && Boolean(target?.closest("a, button, label, input, textarea, summary")));
    };
    const down = () => ring.classList.add("down");
    const up = () => ring.classList.remove("down");
    const leave = () => {
      ring.classList.remove("on");
      settle();
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointerdown", ripple);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div ref={ringRef} className="cursor" aria-hidden="true">
      <i />
      <b ref={wordRef}>View</b>
    </div>
  );
}
