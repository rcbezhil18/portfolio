"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppRuntime } from "@/lib/viewport";
import { ActionPill, Icons } from "@/components/shared/BrandIcons";
import { HeroCanvas } from "@/components/shared/HeroCanvas";
import { CommandPalette } from "@/components/shared/CommandPalette";
import { InteractiveTerminal } from "@/components/shared/InteractiveTerminal";

const NAV_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "Experience" },
  { href: "/certifications", label: "Certifications" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export function DesktopShell({ children }: { children: React.ReactNode }) {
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

  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      setScrollProgress(pct);
      setShowBackToTop(y > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative flex min-h-[100dvh] flex-col">
      <HeroCanvas />

      {/* Top Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="no-print fixed top-0 left-0 z-[90] h-[2px] bg-[var(--accent-primary)] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <a href="#main-content" className="skip-link no-print">
        Skip to main content
      </a>

      {/* Single-Line Floating Pill Navigation Bar (<= 68px) */}
      <header className="no-print sticky top-3 z-50 mx-auto w-full max-w-[1320px] px-8">
        <div className="desktop-nav-pill flex h-14 items-center justify-between gap-4 rounded-full px-4">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-full pr-2 text-sm font-semibold text-[var(--text-primary)]"
          >
            <img
              src="/images/ezhilarasan-portrait.jpg"
              alt="Ezhilarasan M portrait"
              width={32}
              height={32}
              className="h-8 w-8 rounded-full object-cover border border-[var(--border-strong)]"
            />
            <span className="font-display tracking-tight whitespace-nowrap">
              Ezhilarasan<span className="text-[var(--accent-primary)]">.tech</span>
            </span>
          </Link>

          <nav aria-label="Primary Desktop Navigation" className="flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[var(--accent-soft-bg)] text-[var(--text-primary)] border border-[var(--accent-soft-border)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bezel-outer-bg)]"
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
              aria-label="Open command search (Ctrl+K)"
              className="inline-flex h-9 items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-3 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-soft-border)] hover:text-[var(--text-primary)]"
            >
              <Icons.MagnifyingGlass size={14} />
              <span className="font-mono">Ctrl+K</span>
            </button>

            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              aria-label="Open interactive terminal (~)"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-soft-border)] hover:text-[var(--text-primary)]"
            >
              <Icons.TerminalWindow size={16} />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-soft-border)] hover:text-[var(--text-primary)]"
            >
              {theme === "dark" ? <Icons.Sun size={16} /> : <Icons.Moon size={16} />}
            </button>

            <Link href="/admin" aria-label="Open Admin Console">
              <ActionPill className="py-1.5 pl-4 pr-1.5 text-xs">Admin</ActionPill>
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Editorial Multi-Column Desktop Footer */}
      <footer className="no-print mt-20 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="desktop-container py-14">
          <div className="grid grid-cols-12 gap-10">
            <div className="col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src="/images/ezhilarasan-portrait.jpg"
                  alt="Ezhilarasan M"
                  width={42}
                  height={42}
                  className="h-10 w-10 rounded-full object-cover border border-[var(--border-strong)]"
                />
                <div>
                  <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {bundle.profile.name}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {bundle.profile.programme} · {bundle.profile.location}
                  </p>
                </div>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                Full Stack &amp; AI Systems Engineer shipping production websites, multi-platform cloud architectures, and IEEE-verified ML research.
              </p>
              <p className="font-mono text-xs text-[var(--text-muted)]">
                IEEE #{bundle.profile.ieeeMemberId.replace(/^#/, "")} · Updated {bundle.profile.lastUpdated}
              </p>
            </div>

            <div className="col-span-2 space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Navigation
              </p>
              <ul className="space-y-2 text-sm">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Compliance
              </p>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/privacy" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                    Privacy (India DPDP)
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                    Terms of Use
                  </Link>
                </li>
                <li>
                  <Link href="/cookies" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                    Cookie Policy
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={resetCookieConsent}
                    className="text-left text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
                  >
                    Cookie Preferences
                  </button>
                </li>
              </ul>
            </div>

            <div className="col-span-3 space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Direct Channels
              </p>
              <div className="space-y-2 text-sm text-[var(--text-secondary)]">
                <a
                  href={`mailto:${bundle.profile.emailPrimary}`}
                  className="flex items-center gap-2 hover:text-[var(--accent-primary)]"
                >
                  <Icons.EnvelopeSimple size={16} />
                  <span>{bundle.profile.emailPrimary}</span>
                </a>
                <a
                  href="https://wa.me/918754263278"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[var(--accent-primary)]"
                >
                  <Icons.WhatsappLogo size={16} />
                  <span>{bundle.profile.phone}</span>
                </a>
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={bundle.profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                  >
                    <Icons.GithubLogo size={18} />
                  </a>
                  <a
                    href={bundle.profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                  >
                    <Icons.LinkedinLogo size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--text-muted)]">
            <span>© {new Date().getFullYear()} {bundle.profile.name}. Engineered in India.</span>
            <span>Hosted on Firebase Spark Plan · Custom domain ezhil.tech</span>
          </div>
        </div>
      </footer>

      {/* Floating Desktop Quick Controls (Shown smoothly after scroll so hero stays clear) */}
      {showBackToTop && (
        <div
          className={`no-print fixed right-6 z-40 flex flex-col items-end gap-2.5 ${
            cookieConsent === "unset" ? "bottom-24" : "bottom-6"
          }`}
        >
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-lg transition-transform hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
          >
            <Icons.ArrowUp size={18} weight="bold" />
          </button>

          <Link
            href="/contact"
            aria-label="Contact Ezhilarasan"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-btn)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-btn-text)] shadow-lg transition-all hover:bg-[var(--accent-btn-hover)]"
          >
            <Icons.ChatCircleText size={16} weight="fill" />
            <span>Let&apos;s Talk</span>
          </Link>
        </div>
      )}

      {/* DPDP / Privacy Cookie Consent Banner */}
      {cookieConsent === "unset" && (
        <aside
          aria-label="Privacy and cookie notice"
          className="no-print fixed bottom-4 left-6 z-50 max-w-md"
        >
          <div className="bezel-outer shadow-2xl">
            <div className="bezel-inner flex flex-col gap-3 p-4">
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                Essential storage saves your theme and consent state. Optional Firebase Analytics is disabled unless you opt in.{" "}
                <Link href="/cookies" className="underline text-[var(--accent-secondary)]">
                  Cookie Policy
                </Link>
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={acceptAllCookies}
                  className="rounded-full bg-[var(--accent-btn)] px-4 py-1.5 text-xs font-semibold text-[var(--accent-btn-text)] hover:bg-[var(--accent-btn-hover)]"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={acceptEssentialOnly}
                  className="rounded-full border border-[var(--border-strong)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                >
                  Essential Only
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      <CommandPalette />
      <InteractiveTerminal />
    </div>
  );
}
