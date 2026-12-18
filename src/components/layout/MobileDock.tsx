"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, CodeXml, FileText, GraduationCap, Images, Palette } from "lucide-react";
import { scrollToTop } from "@/lib/motion/scroll";
import { isActive } from "./SiteHeader";

/* Each picture has one part that moves when its page is chosen: the door opens, the code types itself,
   the head nods, the envelope opens, and the four dots gather into a cross. */
const HOUSE = (
  <>
    <path d="M4 13.6 14 5l10 8.6" />
    <path d="M7 11.5V22a1.4 1.4 0 0 0 1.4 1.4h11.2A1.4 1.4 0 0 0 21 22V11.5" />
    <path className="door" d="M11.4 23.4v-6.2a1 1 0 0 1 1-1h3.2a1 1 0 0 1 1 1v6.2" />
  </>
);
const SCREEN = (
  <>
    <rect x="3.6" y="5.6" width="20.8" height="16.8" rx="3" />
    <path d="M3.6 10.4h20.8" />
    <path className="code" d="M8 14.4h8" pathLength={1} />
    <path className="code" d="M8 18.2h12" pathLength={1} />
  </>
);
const PERSON = (
  <>
    <path d="M5 23.6c.9-4.5 4.4-6.6 9-6.6s8.1 2.1 9 6.6" />
    <g className="head">
      <circle cx="14" cy="9.8" r="4.1" />
      <path d="M8.4 9.8a5.6 5.6 0 0 1 11.2 0" />
      <path className="cups" d="M8.4 9v2.6M19.6 9v2.6" />
    </g>
  </>
);
const LETTER = (
  <>
    <path d="M4 9.2v11.4A2.4 2.4 0 0 0 6.4 23h15.2a2.4 2.4 0 0 0 2.4-2.4V9.2" />
    <path className="flap" d="M4 9.2a1.5 1.5 0 0 1 1.5-1.5h17A1.5 1.5 0 0 1 24 9.2L14 16 4 9.2" />
    <path className="note" d="M9.5 14h9M9.5 18h6" />
  </>
);
const DOTS = (
  <g className="dots">
    <rect x="6" y="6" width="6" height="6" rx="1.8" />
    <rect x="16" y="6" width="6" height="6" rx="1.8" />
    <rect x="6" y="16" width="6" height="6" rx="1.8" />
    <rect x="16" y="16" width="6" height="6" rx="1.8" />
  </g>
);

const TABS = [
  { label: "Home", href: "/", art: HOUSE },
  { label: "Projects", href: "/projects", art: SCREEN },
  { label: "About", href: "/about", art: PERSON },
  { label: "Contact", href: "/contact", art: LETTER },
];
const MORE = [
  { label: "Skills", href: "/skills", icon: CodeXml },
  { label: "Resume", href: "/resume", icon: FileText },
  { label: "Certificates", href: "/certifications", icon: Award },
  { label: "Education", href: "/education", icon: GraduationCap },
  { label: "Design", href: "/design", icon: Palette },
  { label: "Gallery", href: "/gallery", icon: Images },
];

const Art = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 28 28" aria-hidden="true">
    {children}
  </svg>
);

/**
 * The bottom menu on phones and tablets: a black bar with white pictures. A white capsule glides to the
 * page that was chosen, stretching on the way. Links go through the same page change as everywhere else
 * (RouteStage), and the bar stays in front of it.
 */
export default function MobileDock() {
  const pathname = usePathname() || "/";
  const [next, setNext] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const still = useReducedMotion();
  const button = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const here = next ?? pathname;

  const tab = TABS.findIndex((t) => isActive(here, t.href));
  const at = open || MORE.some((m) => isActive(here, m.href)) ? TABS.length : tab;

  useEffect(() => {
    const leave = (e: Event) => {
      setNext((e as CustomEvent<string>).detail);
      setOpen(false);
    };
    const arrive = () => setNext(null);
    window.addEventListener("ezhil:leaving", leave);
    window.addEventListener("ezhil:arrived", arrive);
    return () => {
      window.removeEventListener("ezhil:leaving", leave);
      window.removeEventListener("ezhil:arrived", arrive);
    };
  }, []);

  const close = useCallback((back = false) => {
    setOpen(false);
    if (back) button.current?.focus({ preventScroll: true });
  }, []);

  // Escape, a tap outside or scrolling on puts the sheet away.
  useEffect(() => {
    if (!open) return;
    sheet.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    const from = window.scrollY;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    const onScroll = () => Math.abs(window.scrollY - from) > 40 && close();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open, close]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <div className="dock-box" data-ride={next !== null || undefined}>
      <AnimatePresence>
        {open && (
          <motion.div
            key="shade"
            className="dock-shade"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: still ? 0 : 0.25 }}
            onClick={() => close()}
          />
        )}
        {open && (
          <motion.div
            key="sheet"
            ref={sheet}
            id="more-pages"
            className="dock-sheet"
            exit={still ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: 26, scale: 0.94, transition: { duration: 0.2 } }}
          >
            <nav aria-label="More pages">
              <ul>
                {MORE.map((m, i) => (
                  <li key={m.href} style={{ "--i": i } as CSSProperties}>
                    <Link href={m.href} aria-current={isActive(pathname, m.href) ? "page" : undefined} onClick={() => close()}>
                      <m.icon aria-hidden="true" />
                      <span>{m.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="dock" aria-label="Main pages">
        <i className="dock-here" style={{ "--at": Math.max(0, at) } as CSSProperties} data-off={at < 0 || undefined} aria-hidden="true">
          <b key={at} />
        </i>
        <ul>
          {TABS.map((t, i) => (
            <li key={t.href}>
              <Link
                href={t.href}
                className="dock-btn"
                data-here={at === i || undefined}
                aria-current={isActive(pathname, t.href) ? "page" : undefined}
                onClick={(e) => {
                  close();
                  if (pathname !== t.href) return;
                  e.preventDefault();
                  scrollToTop();
                }}
              >
                <Art>{t.art}</Art>
                <span>{t.label}</span>
              </Link>
            </li>
          ))}
          <li>
            <button
              ref={button}
              type="button"
              className="dock-btn"
              data-here={at === TABS.length || undefined}
              data-open={open || undefined}
              aria-expanded={open}
              aria-controls="more-pages"
              onClick={() => setOpen((o) => !o)}
            >
              <Art>{DOTS}</Art>
              <span>More</span>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
