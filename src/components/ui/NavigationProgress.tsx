"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Slim top route transition indicator triggered on internal link clicks
 * with a subtle anti-flicker delay.
 */
export default function NavigationProgress() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const showTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finishTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const trickleRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearAllTimers = () => {
    if (showTimerRef.current) clearTimeout(showTimerRef.current);
    if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    if (trickleRef.current) clearInterval(trickleRef.current);
    showTimerRef.current = null;
    finishTimerRef.current = null;
    trickleRef.current = null;
  };

  // Finish bar smoothly once Next.js commits the new pathname
  useEffect(() => {
    clearAllTimers();
    if (!active) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgress(100);
    finishTimerRef.current = setTimeout(() => {
      setActive(false);
      setProgress(0);
    }, 240);
  }, [pathname, active]);

  // Listen to internal <Link> click intent with anti-flicker show delay
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = (e.target as HTMLElement | null)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href || !href.startsWith("/") || target.getAttribute("target") === "_blank" || target.hasAttribute("download")) {
        return;
      }
      const destPath = href.split("?")[0].split("#")[0];
      if (destPath === window.location.pathname) return;

      clearAllTimers();
      showTimerRef.current = setTimeout(() => {
        setActive(true);
        setProgress(22);
        trickleRef.current = setInterval(() => {
          setProgress((p) => (p >= 88 ? p : p + (88 - p) * 0.18));
        }, 180);
      }, 90);

      // Safety cleanup if navigation cancels or stays on same route
      finishTimerRef.current = setTimeout(() => {
        clearAllTimers();
        setActive(false);
        setProgress(0);
      }, 4500);
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      clearAllTimers();
    };
  }, []);

  if (!active) return null;

  return (
    <div
      role="progressbar"
      aria-label="Page navigation loading"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
      className="fixed top-0 left-0 right-0 z-[10000] h-[2.5px] pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400 transition-[width] duration-200 ease-out shadow-[0_0_10px_rgba(139,92,246,0.6)]"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
