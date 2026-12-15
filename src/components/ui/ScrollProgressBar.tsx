"use client";

import { useEffect, useState } from "react";

/**
 * Thin fixed reading progress indicator tracking vertical page scroll percentage.
 */
export default function ScrollProgressBar() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
      if (maxScroll <= 0) {
        setPct(0);
        return;
      }
      setPct(Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100))));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (pct <= 1) return null;

  return (
    <div
      aria-hidden="true"
      data-scroll-progress="true"
      className="fixed top-0 left-0 right-0 z-[45] h-[2px] pointer-events-none print:hidden"
    >
      <div
        className="h-full bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400 transition-[width] duration-75 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
