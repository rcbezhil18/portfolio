"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Brass reading line on case studies. Moves by transform only. */
export default function ScrollProgressBar() {
  const pathname = usePathname() || "/";
  const ref = useRef<HTMLDivElement>(null);
  const shown = /^\/projects\/./.test(pathname);

  useEffect(() => {
    if (!shown) return;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, [shown, pathname]);

  if (!shown) return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-scroll-progress="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-brass"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
