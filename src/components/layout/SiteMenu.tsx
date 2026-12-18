"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, Terminal, X } from "lucide-react";
import Btn from "@/components/motion/Btn";
import { isActive } from "./SiteHeader";
import { lockScroll } from "@/lib/motion/scroll";

const MAIN = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];
const MORE = [
  { label: "Certificates", href: "/certifications" },
  { label: "Education", href: "/education" },
  { label: "Design", href: "/design" },
  { label: "Gallery", href: "/gallery" },
];

const EASE: [number, number, number, number] = [0.16, 0.84, 0.24, 1];

const COLUMNS = [0, 1, 2, 3, 4];
const SWEEP: [number, number, number, number] = [0.72, 0, 0.18, 1];

/** Full-screen menu. Five columns in the colour of the stage light drop in, one after another. */
export default function SiteMenu({
  open,
  pathname,
  onClose,
  onTerminalOpen,
}: {
  open: boolean;
  pathname: string;
  onClose: () => void;
  onTerminalOpen: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const unlock = lockScroll();
    panel.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const stops = panel.current.querySelectorAll<HTMLElement>("a, button");
      const first = stops[0];
      const last = stops[stops.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      unlock();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-lenis-prevent
          className="site-menu"
        >
          <div className="menu-cols" aria-hidden="true">
            {COLUMNS.map((i) => (
              <motion.i
                key={i}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1, transition: { duration: 0.62, ease: SWEEP, delay: i * 0.055 } }}
                exit={{ scaleY: 0, transition: { duration: 0.46, ease: SWEEP, delay: 0.08 + (4 - i) * 0.04 } }}
              />
            ))}
          </div>
          <motion.div
            className="wrap site-menu-in"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -24, transition: { duration: 0.2 } }}
          >
            <button type="button" className="icon-btn site-menu-x" onClick={onClose} aria-label="Close menu">
              <X aria-hidden="true" />
            </button>

            <nav aria-label="All pages" className="site-menu-grid">
              <ul>
                {MAIN.map((item, i) => (
                  <li key={item.href}>
                    <motion.span
                      initial={{ y: "110%" }}
                      animate={{ y: 0, transition: { duration: 0.7, ease: EASE, delay: 0.3 + i * 0.05 } }}
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={isActive(pathname, item.href) ? "page" : undefined}
                        className="display menu-big"
                      >
                        {item.label}
                      </Link>
                    </motion.span>
                  </li>
                ))}
              </ul>
              <motion.div
                className="site-menu-side"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: 0.55 } }}
              >
                <ul>
                  {MORE.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="tl"
                        aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3">
                  <Btn
                    small
                    label="Ask the assistant"
                    icon={<Sparkles aria-hidden="true" />}
                    onClick={() => {
                      onClose();
                      window.dispatchEvent(new CustomEvent("ezhil:open-ai"));
                    }}
                  />
                  <Btn
                    small
                    label="Open terminal"
                    icon={<Terminal aria-hidden="true" />}
                    onClick={() => {
                      onClose();
                      onTerminalOpen();
                    }}
                  />
                </div>
                <p>
                  <a href="mailto:rcbezhil18@gmail.com" className="tl">
                    rcbezhil18@gmail.com
                  </a>
                </p>
              </motion.div>
            </nav>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
