"use client";

import React from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import { HOME_EXPERTISE_PILLARS } from "@/lib/portfolio-curation";
import { ActionButton, Icons } from "@/components/shared/BrandIcons";

function renderMobilePillarIcon(iconKey: "code" | "database" | "sparkle") {
  switch (iconKey) {
    case "code":
      return <Icons.Code size={16} />;
    case "database":
      return <Icons.Database size={16} />;
    case "sparkle":
      return <Icons.Sparkle size={16} />;
  }
}

export function HomeMobile() {
  const { bundle } = useAppRuntime();
  const { profile } = bundle;

  return (
    <div className="space-y-12 pb-6">
      {/* 1. Focused Personal Hero */}
      <section className="mobile-container pt-5">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
          <div className="space-y-4 md:col-span-7">
            <p className="font-mono text-[11px] text-[var(--text-muted)]">
              {profile.name} · Software Developer
            </p>

            <h1 className="font-display text-[2rem] leading-[1.08] font-medium tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
              Designing dependable web platforms &amp; applied software.
            </h1>

            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              Clean user interfaces, reliable backend data models, and thoughtful applied AI
              built at <span className="font-mono text-xs text-[var(--text-primary)]">ezhil.tech</span>.
            </p>

            <div className="grid grid-cols-2 gap-2.5 pt-1 sm:max-w-md">
              <Link href="/projects">
                <ActionButton variant="primary" size="sm" className="min-h-[44px] w-full justify-center">
                  Explore My Work
                </ActionButton>
              </Link>
              <Link href="/contact">
                <ActionButton
                  variant="secondary"
                  size="sm"
                  icon={<Icons.EnvelopeSimple size={15} />}
                  className="min-h-[44px] w-full justify-center"
                >
                  Contact Me
                </ActionButton>
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="atelier-frame mx-auto max-w-[270px] sm:max-w-[310px] md:max-w-none">
              <div className="atelier-frame-inner">
                <img
                  src="/images/ezhilarasan-portrait.jpg"
                  alt="Portrait of Ezhilarasan M, Software Developer"
                  className="aspect-[4/3.6] w-full object-cover object-[50%_20%] md:aspect-[4/4.2]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Short About */}
      <section className="border-t border-[var(--border-hairline)] pt-10">
        <div className="mobile-container space-y-3.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-link)]">
            About
          </p>
          <h2 className="font-display text-2xl font-medium tracking-tight text-[var(--text-primary)]">
            Background &amp; engineering focus
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            I&apos;m {profile.name}, a Computer Science &amp; Engineering student from Tamil Nadu,
            India building full-stack web platforms, clear data systems, and practical AI workflows.
          </p>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            I focus on clean user experiences across both desktop and mobile viewports backed by
            maintainable code.
          </p>
          <div className="pt-1">
            <Link
              href="/experience"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-link)]"
            >
              <span>Full experience &amp; education</span>
              <Icons.ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. What I Do — 3 Concise Pillars */}
      <section className="border-t border-[var(--border-hairline)] pt-10">
        <div className="mobile-container space-y-6">
          <div className="flex items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-link)]">
                What I Do
              </p>
              <h2 className="font-display text-2xl font-medium tracking-tight text-[var(--text-primary)]">
                Core areas
              </h2>
            </div>
            <Link
              href="/skills"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1 font-mono text-xs font-medium text-[var(--accent-link)]"
            >
              <span>All skills</span>
              <Icons.ArrowRight size={13} />
            </Link>
          </div>

          <div className="space-y-5">
            {HOME_EXPERTISE_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="space-y-2 border-t border-[var(--border-strong)] pt-4"
              >
                <div className="flex items-center justify-between text-[var(--text-muted)]">
                  <span className="font-mono text-xs font-medium text-[var(--accent-link)]">
                    {pillar.index}
                  </span>
                  {renderMobilePillarIcon(pillar.iconKey)}
                </div>
                <h3 className="font-display text-lg font-medium text-[var(--text-primary)]">
                  {pillar.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {pillar.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--border-hairline)] pt-3 font-mono text-xs">
            <Link
              href="/projects"
              className="inline-flex min-h-[40px] items-center gap-1 font-medium text-[var(--text-primary)]"
            >
              <span>Projects</span>
              <Icons.ArrowRight size={12} />
            </Link>
            <Link
              href="/certifications"
              className="inline-flex min-h-[40px] items-center gap-1 text-[var(--text-secondary)]"
            >
              <span>Certifications</span>
              <Icons.ArrowRight size={12} />
            </Link>
            <Link
              href="/resume"
              className="inline-flex min-h-[40px] items-center gap-1 text-[var(--text-secondary)]"
            >
              <span>Resume</span>
              <Icons.ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Clean Closing Contact Section */}
      <section className="border-t border-[var(--border-hairline)] pt-10">
        <div className="mobile-container space-y-5">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-link)]">
              Contact
            </p>
            <h2 className="font-display text-2xl font-medium tracking-tight text-[var(--text-primary)]">
              Let&apos;s build or work together.
            </h2>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              Open for software engineering internships, technical discussions, and full-stack work.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <Link href="/contact">
              <ActionButton variant="primary" size="sm" className="min-h-[44px] w-full justify-center">
                Contact Me
              </ActionButton>
            </Link>
            <a
              href="https://wa.me/918754263278"
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-touch-target inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-primary)]"
            >
              <Icons.WhatsappLogo size={16} />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] text-xs">
            <a
              href={`mailto:${profile.emailPrimary}`}
              className="flex min-h-[44px] items-center justify-between gap-2 font-mono text-[var(--text-primary)]"
            >
              <span className="text-[var(--text-muted)]">Email</span>
              <span>{profile.emailPrimary}</span>
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center justify-between gap-2 font-mono text-[var(--text-secondary)]"
            >
              <span className="text-[var(--text-muted)]">GitHub</span>
              <span>github.com/rcbezhil18</span>
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center justify-between gap-2 font-mono text-[var(--text-secondary)]"
            >
              <span className="text-[var(--text-muted)]">LinkedIn</span>
              <span>linkedin.com/in/ezhilarasan--m</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
