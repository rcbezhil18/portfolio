"use client";

import { useEffect, useRef } from "react";
import { prefersStill } from "@/lib/motion/env";
import { scrub } from "@/lib/motion/scrub";

/** Draws "A -> B -> C" as connected steps. The line follows the scroll. */
export default function FlowDiagram({ flow }: { flow: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const steps = flow
    .split(/->|→/)
    .map((s) => s.trim())
    .filter(Boolean);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersStill()) return;
    el.style.setProperty("--p", "0");
    const marks = Array.from(el.children);
    return scrub(el, "through", (p) => {
      const drawn = Math.min(1, Math.max(0, (p - 0.14) / 0.36));
      el.style.setProperty("--p", drawn.toFixed(3));
      marks.forEach((m, i) =>
        m.classList.toggle("lit", drawn >= (marks.length > 1 ? i / (marks.length - 1) : 0) - 0.02)
      );
    });
  }, [flow]);

  if (steps.length < 2) return <pre className="p-5 whitespace-pre-wrap">{flow}</pre>;
  return (
    <ol ref={ref} className="flow" style={{ "--n": steps.length } as React.CSSProperties}>
      {steps.map((s) => (
        <li key={s} className="lit">
          <i aria-hidden="true" />
          <span>{s}</span>
        </li>
      ))}
    </ol>
  );
}
