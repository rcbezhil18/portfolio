"use client";

import { useEffect, useRef } from "react";
import { prefersStill } from "@/lib/motion/env";

/** Counts up once when first seen. The final number is always in the HTML. */
export default function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const places = Number.isInteger(value) ? 0 : 2;
  const text = value.toFixed(places);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersStill() || typeof IntersectionObserver === "undefined") return;
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1300);
        el.textContent = (value * (1 - Math.pow(1 - t, 4))).toFixed(places);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = text;
    };
  }, [value, places, text]);

  return (
    <span ref={ref} className="tabular-nums">
      {text}
    </span>
  );
}
