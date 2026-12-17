"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Moon, Search, Sun } from "lucide-react";
import SiteMenu from "./SiteMenu";
import { Roll } from "@/components/motion/Btn";
import { canAnimate, prefersStill } from "@/lib/motion/env";
import { nameOf } from "@/lib/motion/route-names";
import { isDarkTheme, toggleTheme } from "@/lib/theme";

const LINKS = [
  { label: "Work", href: "/projects" },
  { label: "Design", href: "/design" },
  { label: "Skills", href: "/skills" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

/** The brass line under the current link. On a change it stretches across to the new one, then lets go. */
function NavMark({ here }: { here: string }) {
  const ref = useRef<HTMLElement>(null);
  const was = useRef({ x: 0, w: 0 });

  useEffect(() => {
    const mark = ref.current;
    const nav = mark?.parentElement;
    if (!mark || !nav) return;
    const css = ({ x, w }: { x: number; w: number }) => `translateX(${x}px) scaleX(${w})`;
    const put = (move: boolean) => {
      const link = nav.querySelector<HTMLElement>("[data-here]");
      let from = was.current;
      // No link for this page: the line closes where it was.
      const to = link ? { x: link.offsetLeft, w: link.offsetWidth } : { x: from.x + from.w / 2, w: 0 };
      if (!from.w) from = { x: to.x + to.w / 2, w: 0 };
      was.current = to;
      mark.style.transform = css(to);
      if (!move || !canAnimate() || prefersStill()) return;
      const left = Math.min(from.x, to.x);
      const across = { x: left, w: Math.max(from.x + from.w, to.x + to.w) - left };
      mark.animate(
        [
          { transform: css(from), easing: "cubic-bezier(0.5, 0, 0.3, 1)" },
          { transform: css(across), offset: 0.48, easing: "cubic-bezier(0.5, 0, 0.1, 1)" },
          { transform: css(to) },
        ],
        { duration: 820 }
      );
    };
    put(true);
    if (typeof ResizeObserver === "undefined") return;
    // Fonts arriving or the window changing width move the links; the first call is only the greeting.
    let greeted = false;
    const watch = new ResizeObserver(() => {
      if (greeted) put(false);
      greeted = true;
    });
    watch.observe(nav);
    return () => watch.disconnect();
  }, [here]);

  return <i ref={ref} className="nav-mark" aria-hidden="true" />;
}

/** The only navigation bar. Leaves on scroll down, returns on scroll up. */
export default function SiteHeader({
  onTerminalOpen,
  onPaletteOpen,
}: {
  onTerminalOpen: () => void;
  onPaletteOpen: () => void;
}) {
  const pathname = usePathname() || "/";
  const ref = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [menu, setMenu] = useState(false);
  const [dark, setDark] = useState(true);
  const still = useReducedMotion();
  /** Where a page change is heading; the bar shows it before the page has changed. */
  const [next, setNext] = useState<string | null>(null);
  const here = next ?? pathname;
  const word = here === "/" ? "ezhil.tech" : nameOf(here);

  useEffect(() => {
    const leave = (e: Event) => setNext((e as CustomEvent<string>).detail);
    const arrive = () => setNext(null);
    window.addEventListener("ezhil:leaving", leave);
    window.addEventListener("ezhil:arrived", arrive);
    return () => {
      window.removeEventListener("ezhil:leaving", leave);
      window.removeEventListener("ezhil:arrived", arrive);
    };
  }, []);

  useEffect(() => {
    const sync = () => setDark(isDarkTheme());
    sync();
    window.addEventListener("ezhil:theme-change", sync);
    return () => window.removeEventListener("ezhil:theme-change", sync);
  }, []);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const read = () => {
      frame = 0;
      const y = window.scrollY;
      const bar = ref.current;
      if (!bar) return;
      bar.classList.toggle("solid", y > 24);
      document.documentElement.toggleAttribute("data-top", y <= 24);
      if (Math.abs(y - last) < 6) return;
      const away = y > last && y > 220;
      bar.classList.toggle("away", away);
      document.documentElement.toggleAttribute("data-reading", away);
      last = y;
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", ask, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", ask);
    };
  }, []);

  const closeMenu = () => {
    setMenu(false);
    menuButton.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <header ref={ref} className={`site-head ${/^\/projects\/./.test(pathname) ? "on-field" : ""}`}>
        <div className="wrap flex h-full items-center justify-between gap-5">
          <Link href="/" aria-label="Ezhilarasan M, home" className="brand-link">
            <img src="/avatar-ring-132.webp" alt="" width={38} height={38} />
            <span className="hidden lg:inline">ezhil.tech</span>
            {/* Without room for the links, the bar says which page this is. */}
            <span className="brand-now lg:hidden">
              <AnimatePresence initial={false}>
                <motion.span
                  key={word}
                  initial={{ y: "115%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-115%" }}
                  transition={{ duration: still ? 0 : 0.55, ease: [0.6, 0, 0.1, 1] }}
                >
                  {word}
                </motion.span>
              </AnimatePresence>
            </span>
          </Link>

          <nav aria-label="Primary" className="relative hidden items-center gap-7 lg:flex xl:gap-9">
            {LINKS.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link"
                  aria-current={active ? "page" : undefined}
                  data-here={isActive(here, item.href) || undefined}
                >
                  <Roll>{item.label}</Roll>
                </Link>
              );
            })}
            <NavMark here={here} />
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="icon-btn"
              onClick={onPaletteOpen}
              aria-label="Search site (Ctrl+K)"
              title="Search (Ctrl+K)"
            >
              <Search aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-btn"
              data-theme-button
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              title={dark ? "Light mode" : "Dark mode"}
              onClick={toggleTheme}
            >
              {/* What is in the sky now. The coder brings in the other one. */}
              {dark ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
            </button>
            <button
              ref={menuButton}
              type="button"
              className="icon-btn burger"
              aria-label="Open menu"
              aria-expanded={menu}
              onClick={() => setMenu(true)}
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <SiteMenu
        open={menu}
        pathname={pathname}
        onClose={closeMenu}
        onTerminalOpen={onTerminalOpen}
      />
    </>
  );
}
