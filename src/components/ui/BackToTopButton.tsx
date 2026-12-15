"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Floating Back-to-Top control appearing smoothly after scrollY > 400.
 * Positioned above MobileNav/FloatingDock without overlapping AiChatbot or primary CTAs.
 */
export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    const reduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      data-floating-utility="true"
      onClick={handleClick}
      aria-label="Back to top"
      title="Back to top"
      className="fixed bottom-[8.75rem] sm:bottom-24 right-4 sm:right-6 z-30 w-10 h-10 rounded-full bg-slate-950/85 hover:bg-violet-600/30 border border-white/15 hover:border-violet-400/50 text-white/80 hover:text-white shadow-xl backdrop-blur-md flex items-center justify-center transition-all cursor-pointer active:scale-95 print:hidden"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
