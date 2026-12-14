"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppRuntime } from "@/lib/viewport";
import { CommandPalette } from "@/components/shared/CommandPalette";
import { InteractiveTerminal } from "@/components/shared/InteractiveTerminal";
import { Icons } from "@/components/shared/BrandIcons";

const PRIMARY_TABS = [
  { href: "/", label: "Home", Icon: Icons.House },
  { href: "/projects", label: "Projects", Icon: Icons.FolderOpen },
  { href: "/skills", label: "Skills", Icon: Icons.Cpu },
  { href: "/contact", label: "Contact", Icon: Icons.ChatCircleText },
] as const;

const DRAWER_ROUTES = [
  { href: "/experience", label: "Experience & Awards", note: "Internship, RIT CSE '28 & Expo wins", Icon: Icons.Briefcase },
  { href: "/certifications", label: "All Certifications", note: "NPTEL, SWAYAM, Cloud & Verified Scans", Icon: Icons.Certificate },
  { href: "/resume", label: "ATS Resume & PDF", note: "Downloadable PDF & print sheet", Icon: Icons.FileText },
  { href: "/privacy", label: "Privacy Notice", note: "India DPDP Act 2023 compliance", Icon: Icons.ShieldCheck },
  { href: "/terms", label: "Terms of Use", note: "Project showcase & fair terms", Icon: Icons.Globe },
  { href: "/cookies", label: "Cookie Preferences", note: "Manage consent preference", Icon: Icons.Command },
] as const;

export function MobileShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const [moreOpen, setMoreOpen] = useState(false);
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

  const isTabActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="relative flex min-h-dvh flex-col">
      <a
        href="#mobile-main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-btn)] focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-[var(--accent-btn-text)]"
      >
        Skip to content
      </a>

      <header className="mobile-top-bar no-print sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
        <div className="mobile-container flex h-14 items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 font-display text-base font-semibold tracking-tight text-[var(--text-primary)]"
          >
            <span className="h-2 w-2 rounded-xs bg-[var(--accent-primary)]" aria-hidden="true" />
            <span>ezhil.tech</span>
          </Link>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              aria-label="Open portfolio search"
              className="mobile-touch-target inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <Icons.MagnifyingGlass size={18} />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="mobile-touch-target inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {theme === "dark" ? <Icons.Sun size={18} /> : <Icons.Moon size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main id="mobile-main-content" className="mobile-safe-bottom flex-1">
        {children}
      </main>

      <footer className="no-print mobile-safe-bottom border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-8">
        <div className="mobile-container space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[var(--text-primary)]">
              <span className="h-1.5 w-1.5 rounded-xs bg-[var(--accent-primary)]" aria-hidden="true" />
              ezhil.tech
            </span>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              Tamil Nadu, India
            </span>
          </div>

          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {bundle.profile.name} · B.E. CSE &apos;28 · Full-Stack &amp; Applied AI Developer
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--text-muted)]">
            <Link href="/resume" className="hover:text-[var(--text-primary)]">
              Resume
            </Link>
            <Link href="/experience" className="hover:text-[var(--text-primary)]">
              Experience
            </Link>
            <Link href="/certifications" className="hover:text-[var(--text-primary)]">
              Certifications
            </Link>
            <Link href="/privacy" className="hover:text-[var(--text-primary)]">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[var(--text-primary)]">
              Terms
            </Link>
            <button
              type="button"
              onClick={resetCookieConsent}
              className="text-[var(--accent-link)] underline"
            >
              Cookies
            </button>
          </div>
        </div>
      </footer>

      {cookieConsent === "unset" && (
        <div
          role="dialog"
          aria-label="Cookie preferences"
          className="no-print fixed right-3 bottom-20 left-3 z-40"
        >
          <div className="atelier-panel mx-auto max-w-md space-y-2.5 p-3.5">
            <p className="font-display text-xs font-medium text-[var(--text-primary)]">
              Essential Storage &amp; Privacy
            </p>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              Only theme state uses browser storage. Analytics runs strictly after consent.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={acceptAllCookies}
                className="mobile-touch-target flex-1 rounded-lg bg-[var(--accent-btn)] px-3 text-xs font-medium text-[var(--accent-btn-text)]"
              >
                Accept
              </button>
              <button
                type="button"
                onClick={acceptEssentialOnly}
                className="mobile-touch-target flex-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)]"
              >
                Essential only
              </button>
            </div>
          </div>
        </div>
      )}

      {moreOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="More portfolio sections"
          className="no-print fixed inset-0 z-50 flex items-end bg-[var(--bg-scrim)] backdrop-blur-sm"
          onClick={() => setMoreOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-h-[85dvh] overflow-y-auto rounded-t-2xl border-t border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 pb-8"
          >
            <div className="mx-auto max-w-lg space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <p className="font-display text-sm font-medium text-[var(--text-primary)]">
                  Explore ezhil.tech
                </p>
                <button
                  type="button"
                  onClick={() => setMoreOpen(false)}
                  aria-label="Close navigation menu"
                  className="mobile-touch-target inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                >
                  <Icons.X size={18} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {DRAWER_ROUTES.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMoreOpen(false)}
                    className="flex min-h-[52px] items-center gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <item.Icon size={18} className="shrink-0 text-[var(--accent-link)]" />
                    <div className="min-w-0">
                      <p className="font-display text-xs font-medium text-[var(--text-primary)]">
                        {item.label}
                      </p>
                      <p className="truncate text-[11px] text-[var(--text-muted)]">{item.note}</p>
                    </div>
                  </Link>
                ))}

                <button
                  type="button"
                  onClick={() => {
                    setMoreOpen(false);
                    setTerminalOpen(true);
                  }}
                  className="flex min-h-[52px] items-center gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-left transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  <Icons.TerminalWindow size={18} className="shrink-0 text-[var(--accent-link)]" />
                  <div>
                    <p className="font-display text-xs font-medium text-[var(--text-primary)]">
                      Interactive Terminal
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Inspect stack, certs &amp; routes via CLI
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <nav
        aria-label="Mobile bottom navigation"
        className="mobile-bottom-dock no-print fixed right-0 bottom-0 left-0 z-40 border-t border-[var(--border-strong)] bg-[var(--bg-elevated)]"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {PRIMARY_TABS.map((tab) => {
            const active = isTabActive(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 transition-colors ${
                  active ? "text-[var(--accent-primary)]" : "text-[var(--text-muted)]"
                }`}
              >
                <tab.Icon size={20} />
                <span className="text-[10px] font-medium">{tab.label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            aria-expanded={moreOpen}
            className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 transition-colors ${
              moreOpen ? "text-[var(--accent-primary)]" : "text-[var(--text-muted)]"
            }`}
          >
            <Icons.List size={20} />
            <span className="text-[10px] font-medium">More</span>
          </button>
        </div>
      </nav>

      <CommandPalette />
      <InteractiveTerminal />
    </div>
  );
}
