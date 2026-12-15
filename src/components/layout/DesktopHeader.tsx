"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Search, Sun, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

const DESKTOP_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "About", href: "/about" },
  { label: "Certifications", href: "/certifications" },
  { label: "Articles", href: "/blog" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export default function DesktopHeader({
  onTerminalOpen,
  onPaletteOpen,
}: {
  onTerminalOpen?: () => void;
  onPaletteOpen?: () => void;
}) {
  const pathname = usePathname() || "/";
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(!document.documentElement.classList.contains("light-theme"));
    };
    // eslint-disable-next-line react-hooks/set-state-in-effect
    syncTheme();
    window.addEventListener("ezhil:theme-change", syncTheme);
    return () => window.removeEventListener("ezhil:theme-change", syncTheme);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    if (root.classList.contains("light-theme")) {
      root.classList.remove("light-theme");
    } else {
      root.classList.add("light-theme");
    }
    const nextIsDark = !root.classList.contains("light-theme");
    try {
      window.localStorage.setItem("ezhil-theme", nextIsDark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
    setIsDark(nextIsDark);
    window.dispatchEvent(new Event("ezhil:theme-change"));
  };

  return (
    <header className="hidden md:flex sticky top-0 z-40 w-full h-14 px-6 border-b border-white/10 bg-[#02040a]/90 backdrop-blur-md items-center justify-between gap-4 select-none print:hidden">
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Ezhilarasan M — Home"
          title="Home"
          className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:ring-2 hover:ring-violet-500/50 transition-all shrink-0"
        >
          <img
            src="/avatar-ring.png"
            alt="Ezhilarasan M (Ezhil)"
            width={32}
            height={32}
            className="w-8 h-8 rounded-full object-cover shrink-0"
          />
        </Link>

        <nav aria-label="Primary Desktop Navigation" className="flex items-center gap-1 lg:gap-1.5">
          {DESKTOP_NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-2.5 lg:px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap",
                  active
                    ? "bg-violet-600/20 text-violet-300 border border-violet-500/35"
                    : "text-white/70 hover:text-white hover:bg-white/5 border border-transparent"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onPaletteOpen?.()}
            aria-label="Search site (Ctrl+K)"
            title="Search site (Ctrl+K)"
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onTerminalOpen?.()}
            aria-label="Open Developer Terminal"
            title="Open Developer Terminal"
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
