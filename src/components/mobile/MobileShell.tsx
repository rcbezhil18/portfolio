"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppRuntime } from "@/lib/viewport";
import { Icons } from "@/components/shared/BrandIcons";
import { HeroCanvas } from "@/components/shared/HeroCanvas";
import { CommandPalette } from "@/components/shared/CommandPalette";
import { InteractiveTerminal } from "@/components/shared/InteractiveTerminal";

const DOCK_ITEMS = [
  { href: "/", label: "Home", icon: Icons.House },
  { href: "/projects", label: "Work", icon: Icons.FolderOpen },
  { href: "/experience", label: "Journey", icon: Icons.Briefcase },
  { href: "/contact", label: "Contact", icon: Icons.ChatCircleText },
];

const MORE_ROUTES = [
  { href: "/skills", label: "Skills Matrix", sub: "22 tools across 5 tracks", icon: Icons.Code },
  { href: "/certifications", label: "Certifications", sub: "40 verified credentials", icon: Icons.Certificate },
  { href: "/resume", label: "ATS Resume", sub: "Printable CV and PDF", icon: Icons.FileText },
  { href: "/admin", label: "Admin Console", sub: "Firebase Auth protected CMS", icon: Icons.LockKey },
  { href: "/privacy", label: "Privacy Policy", sub: "India DPDP Act notice", icon: Icons.ShieldCheck },
  { href: "/terms", label: "Terms of Use", sub: "Usage and IP terms", icon: Icons.Globe },
];

export function MobileShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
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

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative flex min-h-[100dvh] flex-col">
      <HeroCanvas />

      {/* Top Scroll Progress */}
      <div
        aria-hidden="true"
        className="no-print fixed top-0 left-0 z-[90] h-[2px] bg-[var(--accent-primary)] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <a href="#main-content" className="skip-link no-print">
        Skip to main content
      </a>

      {/* Clean Hairline Top Bar */}
      <header className="no-print mobile-top-bar sticky top-0 z-40 px-4 py-2">
        <div className="mx-auto flex max-w-[760px] items-center justify-between gap-2">
          <Link href="/" className="flex min-w-0 items-center gap-2.5">
            <img
              src="/images/ezhilarasan-portrait.jpg"
              alt="Ezhilarasan M portrait"
              width={28}
              height={28}
              className="h-7 w-7 shrink-0 rounded-[6px] border border-[var(--border-hairline)] object-cover object-top"
            />
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-medium text-[var(--text-primary)]">
                Ezhilarasan.tech
              </p>
              <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                Full Stack &amp; AI Systems
              </p>
            </div>
          </Link>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              aria-label="Open command search"
              className="mobile-touch-target inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Icons.MagnifyingGlass size={18} />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="mobile-touch-target inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {theme === "dark" ? <Icons.Sun size={18} /> : <Icons.Moon size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="mobile-safe-bottom flex-1">
        {children}

        {/* Mobile Compact Footer inside scroll flow above flush bottom nav */}
        <footer className="no-print mt-12 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-8">
          <div className="mx-auto max-w-[760px] space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-display text-sm font-medium text-[var(--text-primary)]">
                  {bundle.profile.name}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  IEEE #{bundle.profile.ieeeMemberId.replace(/^#/, "")} · {bundle.profile.location}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={bundle.profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="mobile-touch-target inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <Icons.GithubLogo size={18} />
                </a>
                <a
                  href={bundle.profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="mobile-touch-target inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <Icons.LinkedinLogo size={18} />
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[var(--text-secondary)]">
              <Link href="/privacy" className="hover:text-[var(--accent-link)]">Privacy (DPDP)</Link>
              <Link href="/terms" className="hover:text-[var(--accent-link)]">Terms</Link>
              <Link href="/cookies" className="hover:text-[var(--accent-link)]">Cookies</Link>
              <button
                type="button"
                onClick={resetCookieConsent}
                className="underline text-[var(--accent-link)]"
              >
                Cookie Preferences
              </button>
            </div>

            <p className="text-xs text-[var(--text-muted)]">
              © {new Date().getFullYear()} {bundle.profile.name}. Built on Firebase Spark · ezhil.tech
            </p>
          </div>
        </footer>
      </main>

      {/* Compact 8px Cookie Consent Bar above flush bottom dock */}
      {cookieConsent === "unset" && (
        <aside
          aria-label="Privacy and cookie notice"
          style={{ bottom: "calc(4.5rem + env(safe-area-inset-bottom, 0px))" }}
          className="no-print fixed left-3 right-3 z-50 mx-auto max-w-[540px]"
        >
          <div className="flex flex-col gap-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-float)] sm:flex-row sm:items-center sm:justify-between">
            <p className="min-w-0 flex-1 text-xs leading-snug text-[var(--text-secondary)]">
              Essential storage &amp; optional analytics.{" "}
              <Link href="/cookies" className="underline text-[var(--accent-link)]">
                Cookie Policy
              </Link>
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={acceptAllCookies}
                className="min-h-[40px] flex-1 rounded-[6px] bg-[var(--accent-btn)] px-3 text-xs font-medium text-[var(--accent-btn-text)] transition-colors duration-150 hover:bg-[var(--accent-btn-hover)] sm:flex-initial"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={acceptEssentialOnly}
                className="min-h-[40px] flex-1 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)] sm:flex-initial"
              >
                Essential Only
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Flush Docked Mobile Bottom Navigation (44px Touch Targets & 8px Active Tiles) */}
      <nav
        aria-label="Primary Mobile Navigation"
        className="no-print mobile-bottom-dock fixed bottom-0 left-0 right-0 z-50"
      >
        <div className="mx-auto grid max-w-[760px] grid-cols-5 items-center gap-1 px-2 py-1.5">
          {DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className={`mobile-touch-target flex flex-col items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-[11px] font-medium leading-none transition-colors duration-150 ${
                  active
                    ? "bg-[var(--accent-soft-bg)] text-[var(--accent-link)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon size={18} />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label="Open more sections drawer"
            className={`mobile-touch-target flex flex-col items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-[11px] font-medium leading-none transition-colors duration-150 ${
              drawerOpen
                ? "bg-[var(--accent-soft-bg)] text-[var(--accent-link)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            {drawerOpen ? <Icons.X size={18} /> : <Icons.List size={18} />}
            <span>More</span>
          </button>
        </div>
      </nav>

      {/* Crisp 12px Mobile Navigation Drawer Sheet */}
      {drawerOpen && (
        <div
          className="no-print fixed inset-0 z-[60] flex flex-col justify-end bg-black/50 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Additional portfolio sections"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="mx-auto w-full max-w-[600px] rounded-t-[12px] border-t border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 pb-8 shadow-[var(--shadow-float)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-base font-medium text-[var(--text-primary)]">
                Explore sections
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close drawer"
                className="mobile-touch-target inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Icons.X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {MORE_ROUTES.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className="flex flex-col gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5 transition-colors duration-150 hover:border-[var(--border-strong)]"
                  >
                    <Icon size={18} className="text-[var(--text-secondary)]" />
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      {item.label}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">{item.sub}</span>
                  </Link>
                );
              })}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  setTerminalOpen(true);
                }}
                className="mobile-touch-target flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
              >
                <Icons.TerminalWindow size={16} className="text-[var(--text-secondary)]" />
                <span>Open Terminal</span>
              </button>

              <a
                href="/Resume_Ezhilarasan_M.pdf"
                download="Resume_Ezhilarasan_M.pdf"
                className="mobile-touch-target flex items-center justify-center gap-2 rounded-lg bg-[var(--accent-btn)] px-4 text-xs font-medium text-[var(--accent-btn-text)] transition-colors duration-150 hover:bg-[var(--accent-btn-hover)]"
              >
                <Icons.DownloadSimple size={16} />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <CommandPalette />
      <InteractiveTerminal />
    </div>
  );
}
