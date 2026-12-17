"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { clamp, prefersStill } from "@/lib/motion/env";
import { scrub } from "@/lib/motion/scrub";

/** A statement that lights up word by word as the visitor scrolls through it. */
export default function Fill({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersStill()) return;
    return scrub(el, "through", () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Begins as the first line clears the lower edge, done when the last line passes the middle.
      const p = clamp((vh * 0.86 - r.top) / (r.height + vh * 0.3));
      el.style.setProperty("--at", (p * (words.length + 4)).toFixed(2));
    });
  }, [words.length]);

  return (
    <p ref={ref} className={`fill ${className}`}>
      {words.map((word, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
