"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Cpu,
  FileText,
  FolderGit2,
  GraduationCap,
  Home,
  Image as ImageIcon,
  LayoutGrid,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
  User,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ROUTE_TITLES: Record<string, string> = {
  "/": "Portfolio",
  "/about": "About",
  "/projects": "Projects",
  "/skills": "Skills",
  "/certifications": "Certifications",
  "/education": "Education",
  "/blog": "Articles",
  "/gallery": "Gallery",
  "/resume": "Resume",
  "/contact": "Contact",
  "/admin": "Admin",
  "/privacy": "Privacy Policy",
  "/terms": "Terms",
  "/cookies": "Cookies",
  "/refund-policy": "Refund Policy",
};

const MORE_LINKS = [
  { title: "About Me", subtitle: "Bio & timeline", href: "/about", icon: User },
  { title: "Certifications", subtitle: "8 verified creds", href: "/certifications", icon: Award },
  { title: "Education", subtitle: "B.E. CSE '28", href: "/education", icon: GraduationCap },
  { title: "Resume & PDF", subtitle: "General CV + Role Fit", href: "/resume", icon: FileText },
  { title: "Articles", subtitle: "Engineering notes", href: "/blog", icon: BookOpen },
  { title: "Visual Gallery", subtitle: "Builds & honors", href: "/gallery", icon: ImageIcon },
];

export default function MobileNav({
  onTerminalOpen,
  onPaletteOpen,
}: {
  onTerminalOpen: () => void;
  onPaletteOpen: () => void;
}) {
  const pathname = usePathname() || "/";
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(!document.documentElement.classList.contains("light-theme"));
    };
    syncTheme();
    window.addEventListener("ezhil:theme-change", syncTheme);
    return () => window.removeEventListener("ezhil:theme-change", syncTheme);
  }, []);

  useEffect(() => {
    if (!isMoreOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMoreOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMoreOpen]);

  const toggleTheme = () => {
    const root = document.documentElement;
    if (root.classList.contains("light-theme")) {
      root.classList.remove("light-theme");
    } else {
      root.classList.add("light-theme");
    }
    const nextIsDark = !root.classList.contains("light-theme");
    try {
      localStorage.setItem("ezhil-theme", nextIsDark ? "dark" : "light");
    } catch {
      // Ignore storage failures
    }
    setIsDark(nextIsDark);
    window.dispatchEvent(new Event("ezhil:theme-change"));
  };

  const pageTitle =
    ROUTE_TITLES[pathname] ||
    (pathname.startsWith("/projects")
      ? "Case Study"
      : pathname.startsWith("/blog")
        ? "Article"
        : "Portfolio");

  const isPrimaryTab =
    pathname === "/" ||
    pathname.startsWith("/projects") ||
    pathname === "/skills" ||
    pathname === "/contact";

  const tabs = [
    { label: "Home", href: "/", icon: Home, active: pathname === "/" },
    { label: "Projects", href: "/projects", icon: FolderGit2, active: pathname.startsWith("/projects") },
    { label: "Skills", href: "/skills", icon: Cpu, active: pathname === "/skills" },
    { label: "Contact", href: "/contact", icon: Mail, active: pathname === "/contact" },
  ];

  return (
    <>
      {/* Sticky Compact Mobile Header */}
      <header className="md:hidden sticky top-0 z-40 w-full h-12 px-3.5 border-b border-white/10 bg-[#02040a]/90 backdrop-blur-md flex items-center justify-between gap-2 select-none print:hidden">
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href="/"
            className="min-h-[36px] py-1.5 inline-flex items-center text-sm font-extrabold tracking-wide text-white hover:text-violet-300 transition-colors shrink-0"
          >
            ezhil.tech
          </Link>
          <span className="text-white/20 text-xs">/</span>
          <span className="text-[11px] font-medium text-white/55 truncate">{pageTitle}</span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onPaletteOpen}
            aria-label="Quick Search"
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/75 flex items-center justify-center active:scale-95 transition-all"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onTerminalOpen}
            aria-label="Open Terminal"
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/75 flex items-center justify-center active:scale-95 transition-all"
          >
            <Terminal className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/75 flex items-center justify-center active:scale-95 transition-all"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Fixed 5-Slot Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile Primary Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/10 bg-[#040711]/95 backdrop-blur-xl px-1.5 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] select-none print:hidden"
      >
        <div className="grid grid-cols-5 gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                onClick={() => setIsMoreOpen(false)}
                aria-label={tab.label}
                className={cn(
                  "flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl min-h-[46px] transition-colors",
                  tab.active
                    ? "bg-violet-600/20 text-violet-300 font-semibold"
                    : "text-white/60 hover:text-white active:bg-white/5"
                )}
              >
                <Icon className="w-[18px] h-[18px]" />
                <span className="text-[10px] leading-none">{tab.label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setIsMoreOpen((prev) => !prev)}
            aria-label="More Pages"
            aria-expanded={isMoreOpen}
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl min-h-[46px] transition-colors cursor-pointer",
              isMoreOpen || !isPrimaryTab
                ? "bg-violet-600/20 text-violet-300 font-semibold"
                : "text-white/60 hover:text-white active:bg-white/5"
            )}
          >
            {isMoreOpen ? <X className="w-[18px] h-[18px]" /> : <LayoutGrid className="w-[18px] h-[18px]" />}
            <span className="text-[10px] leading-none">More</span>
          </button>
        </div>
      </nav>

      {/* Slide-Up Navigation Drawer for Secondary Sections & Utilities */}
      <AnimatePresence>
        {isMoreOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setIsMoreOpen(false)}
            className="md:hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-end"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full rounded-t-3xl border-t border-white/15 bg-[#070b16] p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-violet-400">
                    ezhil.tech
                  </p>
                  <h2 className="text-base font-extrabold text-white">Explore Sections</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMoreOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 text-white/70 flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {MORE_LINKS.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMoreOpen(false)}
                      className={cn(
                        "flex items-center gap-2.5 p-3 rounded-2xl border transition-colors min-h-[54px]",
                        active
                          ? "bg-violet-600/20 border-violet-500/40 text-white"
                          : "bg-white/[0.03] border-white/10 text-white/80 hover:bg-white/[0.07]"
                      )}
                    >
                      <span className="p-2 rounded-xl bg-violet-600/15 border border-violet-500/20 text-violet-400 shrink-0">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold leading-tight truncate">{item.title}</p>
                        <p className="text-[10px] text-white/75 truncate mt-0.5">{item.subtitle}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setIsMoreOpen(false);
                    window.dispatchEvent(new CustomEvent("ezhil:open-ai"));
                  }}
                  className="py-2.5 px-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Ask AI Assistant
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsMoreOpen(false);
                    onTerminalOpen();
                  }}
                  className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/85 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  Open Terminal
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
