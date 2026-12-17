"use client";

import { useEffect, useRef } from "react";
import { prefersStill } from "@/lib/motion/env";
import { scrub } from "@/lib/motion/scrub";

/** Two lines of tool names that slide past each other with the scroll. */
export default function TechRun({ items }: { items: string[] }) {
  const ref = useRef<HTMLElement>(null);
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)];

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersStill()) return;
    const [a, b] = Array.from(el.querySelectorAll<HTMLElement>("ul"));
    return scrub(el, "through", (p) => {
      a.style.transform = `translateX(${(-p * 34).toFixed(3)}%)`;
      b.style.transform = `translateX(${(-34 + p * 34).toFixed(3)}%)`;
    });
  }, []);

  return (
    <section ref={ref} className="tech-run" aria-label="Tools I build with">
      {rows.map((row, i) => (
        <ul key={i}>
          {row.map((name) => (
            <li key={name}>{name}</li>
          ))}
          {row.map((name) => (
            <li key={`${name}-again`} aria-hidden="true">
              {name}
            </li>
          ))}
        </ul>
      ))}
    </section>
  );
}
