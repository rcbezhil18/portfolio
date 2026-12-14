"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppRuntime } from "@/lib/viewport";
import { getProjectHref } from "@/lib/portfolio-curation";
import { Icons } from "@/components/shared/BrandIcons";

interface CommandEntry {
  id: string;
  label: string;
  subtitle: string;
  group: string;
  action: () => void;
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

  const commands = useMemo<CommandEntry[]>(() => {
    const navCommands: CommandEntry[] = [
      {
        id: "nav-home",
        label: "Home",
        subtitle: "Overview, featured work & profile · /",
        group: "Navigation",
        action: () => router.push("/"),
      },
      {
        id: "nav-projects",
        label: "Projects",
        subtitle: `All ${bundle.projects.length} shipped projects · /projects`,
        group: "Navigation",
        action: () => router.push("/projects"),
      },
      {
        id: "nav-skills",
        label: "Skills",
        subtitle: "Categorized engineering matrix · /skills",
        group: "Navigation",
        action: () => router.push("/skills"),
      },
      {
        id: "nav-experience",
        label: "Experience",
        subtitle: "Internship, education & awards · /experience",
        group: "Navigation",
        action: () => router.push("/experience"),
      },
      {
        id: "nav-certs",
        label: "Certifications",
        subtitle: `All ${bundle.certifications.length} verified certificates · /certifications`,
        group: "Navigation",
        action: () => router.push("/certifications"),
      },
      {
        id: "nav-resume",
        label: "Resume",
        subtitle: "ATS resume & PDF export · /resume",
        group: "Navigation",
        action: () => router.push("/resume"),
      },
      {
        id: "nav-contact",
        label: "Contact",
        subtitle: "Inquiry desk & WhatsApp handoff · /contact",
        group: "Navigation",
        action: () => router.push("/contact"),
      },
    ];

    const toolCommands: CommandEntry[] = [
      {
        id: "tool-terminal",
        label: "Open Interactive Terminal",
        subtitle: "Run CLI commands · ~",
        group: "Utilities",
        action: () => setTerminalOpen(true),
      },
      {
        id: "tool-theme",
        label: `Switch to ${theme === "dark" ? "Warm Light" : "Obsidian Dark"} Theme`,
        subtitle: "Toggle visual color mode",
        group: "Utilities",
        action: () => toggleTheme(),
      },
    ];

    const projectCommands: CommandEntry[] = bundle.projects.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      subtitle: `${p.category} · ${p.organization}`,
      group: "Projects",
      action: () => router.push(getProjectHref(p.id)),
    }));

    return [...navCommands, ...toolCommands, ...projectCommands];
  }, [bundle, router, setTerminalOpen, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands.slice(0, 14);
    return commands
      .filter(
        (c) =>
          c.label.toLowerCase().includes(q) ||
          c.subtitle.toLowerCase().includes(q) ||
          c.group.toLowerCase().includes(q)
      )
      .slice(0, 16);
  }, [commands, query]);

  if (!commandPaletteOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--bg-scrim)] px-4 pt-16 backdrop-blur-sm sm:pt-24"
      onClick={() => setCommandPaletteOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="atelier-panel w-full max-w-xl overflow-hidden"
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
          <Icons.MagnifyingGlass size={18} className="shrink-0 text-[var(--text-muted)]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page, project case study, or utility..."
            aria-label="Search commands and projects"
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setCommandPaletteOpen(false)}
            aria-label="Close search"
            className="arch-keycap hover:text-[var(--text-primary)]"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center text-xs text-[var(--text-muted)]">
              No matching pages or projects for &quot;{query}&quot;.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setCommandPaletteOpen(false);
                  setQuery("");
                  item.action();
                }}
                className="flex w-full items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-medium text-[var(--text-primary)]">
                    {item.label}
                  </p>
                  <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                    {item.subtitle}
                  </p>
                </div>
                <span className="arch-tag shrink-0">{item.group}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
