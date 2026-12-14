"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppRuntime } from "@/lib/viewport";
import { CommandPalette } from "@/components/shared/CommandPalette";
import { InteractiveTerminal } from "@/components/shared/InteractiveTerminal";
import { Icons } from "@/components/shared/BrandIcons";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "Experience" },
  { href: "/certifications", label: "Certifications" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
] as const;

export function DesktopShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const {
    theme,
    toggleTheme,
    cookieConsent,
    acceptAllCookies,
    acceptEssentialOnly,
    resetCookieConsent,
    setCommandPaletteOpen,
    setTerminalOpen,
    bundle,
  } = useAppRuntime();

  const isNavActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="relative min-h-dvh flex flex-col">
      <a
        href="#desktop-main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-btn)] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[var(--accent-btn-text)]"
      >
        Skip to content
      </a>

      <header className="desktop-top-bar no-print sticky top-0 z-40">
        <div className="desktop-container flex h-16 items-center justify-between gap-6">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 font-display text-base font-semibold tracking-tight text-[var(--text-primary)] transition-opacity hover:opacity-80"
          >
            <span className="h-2 w-2 rounded-xs bg-[var(--accent-primary)]" aria-hidden="true" />
            <span>ezhil.tech</span>
          </Link>

          <nav aria-label="Primary navigation" className="flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-md px-3 py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 ${
                    active
                      ? "bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]/65 hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              title="Command palette (Ctrl+K)"
              aria-label="Open command search"
              className="inline-flex h-9 items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Icons.MagnifyingGlass size={14} />
              <span className="arch-keycap">Ctrl+K</span>
            </button>

            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              title="Interactive terminal (~)"
              aria-label="Open interactive terminal"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Icons.TerminalWindow size={16} />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              title={theme === "dark" ? "Switch to Warm Editorial Light" : "Switch to Obsidian Dark"}
              aria-label="Toggle color theme"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {theme === "dark" ? <Icons.Sun size={16} /> : <Icons.Moon size={16} />}
            </button>
          </div>
        </div>
      </header>

      <main id="desktop-main-content" className="flex-1 min-w-0">
        {children}
      </main>

      <footer className="no-print border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
        <div className="desktop-container py-12">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2 font-display text-base font-semibold tracking-tight text-[var(--text-primary)]">
                <span className="h-2 w-2 rounded-xs bg-[var(--accent-primary)]" aria-hidden="true" />
                <span>ezhil.tech</span>
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-[var(--text-secondary)]">
                Personal portfolio and engineering log of Ezhilarasan M — Computer Science &amp;
                Engineering student (Class of 2028) &amp; Full-Stack Developer based in Tamil Nadu, India.
              </p>
              <div className="flex items-center gap-3 pt-1 font-mono text-[11px] text-[var(--text-muted)]">
                <span>+91 87542 63278</span>
                <span>·</span>
                <a
                  href={`mailto:${bundle.profile.emailPrimary}`}
                  className="transition-colors hover:text-[var(--text-primary)]"
                >
                  {bundle.profile.emailPrimary}
                </a>
              </div>
            </div>

            <div className="col-span-3 space-y-2.5 text-xs">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Explore
              </p>
              <ul className="space-y-1.5 text-[var(--text-secondary)]">
                <li>
                  <Link href="/" className="hover:text-[var(--text-primary)]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-[var(--text-primary)]">
                    Projects archive ({bundle.projects.length})
                  </Link>
                </li>
                <li>
                  <Link href="/skills" className="hover:text-[var(--text-primary)]">
                    Skills matrix
                  </Link>
                </li>
                <li>
                  <Link href="/experience" className="hover:text-[var(--text-primary)]">
                    Experience &amp; awards
                  </Link>
                </li>
                <li>
                  <Link href="/certifications" className="hover:text-[var(--text-primary)]">
                    Certifications ({bundle.certifications.length})
                  </Link>
                </li>
                <li>
                  <Link href="/resume" className="hover:text-[var(--text-primary)]">
                    Resume
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-4 space-y-2.5 text-xs">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Connect &amp; Compliance
              </p>
              <ul className="space-y-1.5 text-[var(--text-secondary)]">
                <li>
                  <Link href="/contact" className="hover:text-[var(--text-primary)]">
                    Contact &amp; WhatsApp inquiry
                  </Link>
                </li>
                <li>
                  <a
                    href={bundle.profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                  >
                    <span>GitHub</span>
                    <Icons.ArrowUpRight size={11} />
                  </a>
                </li>
                <li>
                  <a
                    href={bundle.profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                  >
                    <span>LinkedIn</span>
                    <Icons.ArrowUpRight size={11} />
                  </a>
                </li>
                <li className="flex flex-wrap items-center gap-3 pt-2 text-[var(--text-muted)]">
                  <Link href="/privacy" className="hover:text-[var(--text-primary)]">
                    Privacy
                  </Link>
                  <Link href="/terms" className="hover:text-[var(--text-primary)]">
                    Terms
                  </Link>
                  <Link href="/cookies" className="hover:text-[var(--text-primary)]">
                    Cookies
                  </Link>
                  <button
                    type="button"
                    onClick={resetCookieConsent}
                    className="text-[var(--accent-link)] hover:underline"
                  >
                    Preferences
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-[var(--border-hairline)] pt-5 text-[11px] text-[var(--text-muted)]">
            <span className="font-mono">ezhil.tech · Built with Next.js, TypeScript &amp; Firebase</span>
            <span>© 2026 Ezhilarasan M · Tamil Nadu, India</span>
          </div>
        </div>
      </footer>

      {cookieConsent === "unset" && (
        <div
          role="dialog"
          aria-label="Cookie and analytics preferences"
          className="no-print fixed bottom-5 right-5 z-40 max-w-sm"
        >
          <div className="atelier-panel space-y-3 p-4">
            <p className="font-display text-xs font-medium text-[var(--text-primary)]">
              Privacy &amp; Essential Storage
            </p>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              Essential theme state uses local storage only. Optional Firebase Analytics activates solely on explicit consent.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={acceptAllCookies}
                className="flex-1 rounded-md bg-[var(--accent-btn)] px-3 py-2 text-xs font-medium text-[var(--accent-btn-text)] transition-colors hover:bg-[var(--accent-btn-hover)]"
              >
                Accept analytics
              </button>
              <button
                type="button"
                onClick={acceptEssentialOnly}
                className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                Essential only
              </button>
            </div>
          </div>
        </div>
      )}

      <CommandPalette />
      <InteractiveTerminal />
    </div>
  );
}
