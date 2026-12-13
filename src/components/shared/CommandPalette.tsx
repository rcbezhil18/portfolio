"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppRuntime } from "@/lib/viewport";
import { Icons } from "@/components/shared/BrandIcons";

interface PaletteItem {
  id: string;
  label: string;
  subtitle: string;
  section: "Navigation" | "Projects" | "Skills" | "Actions";
  onSelect: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    setTerminalOpen,
    toggleTheme,
    theme,
    bundle,
  } = useAppRuntime();

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const closePalette = () => {
    setQuery("");
    setSelectedIndex(0);
    setCommandPaletteOpen(false);
  };

  useEffect(() => {
    if (commandPaletteOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(timer);
    }
  }, [commandPaletteOpen]);

  const items = useMemo<PaletteItem[]>(() => {
    const closeAnd = (fn: () => void) => () => {
      setQuery("");
      setSelectedIndex(0);
      setCommandPaletteOpen(false);
      fn();
    };

    const navItems: PaletteItem[] = [
      { id: "nav-home", label: "Home Overview", subtitle: "/", section: "Navigation", onSelect: closeAnd(() => router.push("/")) },
      { id: "nav-projects", label: "All Projects & Live Builds", subtitle: "/projects", section: "Navigation", onSelect: closeAnd(() => router.push("/projects")) },
      { id: "nav-skills", label: "Engineering Skills Matrix", subtitle: "/skills", section: "Navigation", onSelect: closeAnd(() => router.push("/skills")) },
      { id: "nav-exp", label: "Experience, Awards & Papers", subtitle: "/experience", section: "Navigation", onSelect: closeAnd(() => router.push("/experience")) },
      { id: "nav-certs", label: "40 Verified Certifications", subtitle: "/certifications", section: "Navigation", onSelect: closeAnd(() => router.push("/certifications")) },
      { id: "nav-resume", label: "ATS Resume & Printable CV", subtitle: "/resume", section: "Navigation", onSelect: closeAnd(() => router.push("/resume")) },
      { id: "nav-contact", label: "Contact & WhatsApp Intake", subtitle: "/contact", section: "Navigation", onSelect: closeAnd(() => router.push("/contact")) },
      { id: "nav-admin", label: "Firebase Admin CMS", subtitle: "/admin", section: "Navigation", onSelect: closeAnd(() => router.push("/admin")) },
    ];

    const projectItems: PaletteItem[] = bundle.projects.slice(0, 12).map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      subtitle: `${p.category} · ${p.period}`,
      section: "Projects",
      onSelect: closeAnd(() => router.push(`/projects/${p.id}`)),
    }));

    const skillItems: PaletteItem[] = bundle.skills.slice(0, 10).map((s) => ({
      id: `skill-${s.id}`,
      label: s.name,
      subtitle: `${s.categoryLabel} · ${s.levelLabel}`,
      section: "Skills",
      onSelect: closeAnd(() => router.push("/skills")),
    }));

    const actionItems: PaletteItem[] = [
      {
        id: "act-theme",
        label: `Switch to ${theme === "dark" ? "Light" : "Obsidian Dark"} Theme`,
        subtitle: "Appearance preference",
        section: "Actions",
        onSelect: closeAnd(() => toggleTheme()),
      },
      {
        id: "act-term",
        label: "Open Developer Terminal (~)",
        subtitle: "Interactive CLI inspection",
        section: "Actions",
        onSelect: closeAnd(() => setTerminalOpen(true)),
      },
      {
        id: "act-resume-dl",
        label: "Download Verified Resume PDF",
        subtitle: "Ezhilarasan M ATS CV (Dec 2026)",
        section: "Actions",
        onSelect: closeAnd(() => {
          const link = document.createElement("a");
          link.href = "/Resume_Ezhilarasan_M.pdf";
          link.download = "Resume_Ezhilarasan_M.pdf";
          link.click();
        }),
      },
    ];

    return [...navItems, ...projectItems, ...skillItems, ...actionItems];
  }, [bundle.projects, bundle.skills, router, setCommandPaletteOpen, setTerminalOpen, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 12);
    return items
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.section.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [items, query]);

  if (!commandPaletteOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].onSelect();
    } else if (e.key === "Escape") {
      closePalette();
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette search"
      onClick={closePalette}
    >
      <div
        className="bezel-outer w-full max-w-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="bezel-inner overflow-hidden">
          <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
            <Icons.MagnifyingGlass size={18} className="text-[var(--accent-primary)] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              placeholder="Jump to page, project, skill, or action..."
              aria-label="Search commands"
              className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
            <button
              type="button"
              onClick={closePalette}
              aria-label="Close command palette"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <Icons.X size={15} />
            </button>
          </div>

          <div className="max-h-80 overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
                No matching routes, builds, or actions found.
              </p>
            ) : (
              <ul role="listbox" aria-label="Search results" className="space-y-1">
                {filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <li key={item.id} role="option" aria-selected={active}>
                      <button
                        type="button"
                        onClick={item.onSelect}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                          active
                            ? "bg-[var(--accent-soft-bg)] text-[var(--text-primary)]"
                            : "text-[var(--text-secondary)] hover:bg-[var(--bezel-outer-bg)]"
                        }`}
                      >
                        <div className="min-w-0 pr-3">
                          <div className="truncate text-sm font-medium">{item.label}</div>
                          <div className="truncate text-xs text-[var(--text-muted)]">
                            {item.subtitle}
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full border border-[var(--border-hairline)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                          {item.section}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-4 py-2 text-xs text-[var(--text-muted)]">
            <span>Navigate with Arrow keys and Enter</span>
            <span className="font-mono">ESC to close</span>
          </div>
        </div>
      </div>
    </div>
  );
}
