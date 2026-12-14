"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import { HOME_EXPERTISE_PILLARS } from "@/lib/portfolio-curation";
import { ActionButton, Icons } from "@/components/shared/BrandIcons";
import { PageSettle } from "@/components/shared/MotionPrimitives";

function renderPillarIcon(iconKey: "code" | "database" | "sparkle") {
  switch (iconKey) {
    case "code":
      return <Icons.Code size={18} />;
    case "database":
      return <Icons.Database size={18} />;
    case "sparkle":
      return <Icons.Sparkle size={18} />;
  }
}

export function HomeDesktop() {
  const { bundle } = useAppRuntime();
  const { profile } = bundle;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyPrimaryEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.emailPrimary);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <PageSettle className="min-w-0">
      {/* 1. Focused Personal Hero */}
      <section className="py-16 lg:py-20">
        <div className="desktop-container">
          <div className="grid grid-cols-12 items-center gap-16">
            <div className="col-span-7 space-y-6">
              <p className="font-mono text-xs tracking-wide text-[var(--text-muted)]">
                {profile.name} · Software Developer · Tamil Nadu, India
              </p>

              <h1 className="font-display text-[3.4rem] leading-[1.06] font-medium tracking-[-0.035em] text-[var(--text-primary)]">
                Designing dependable web platforms &amp; applied software.
              </h1>

              <p className="max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">
                I build clean user interfaces, reliable backend data models, and thoughtful
                applied AI features at{" "}
                <span className="font-mono text-sm text-[var(--text-primary)]">ezhil.tech</span>.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link href="/projects">
                  <ActionButton variant="primary">Explore My Work</ActionButton>
                </Link>
                <Link href="/contact">
                  <ActionButton variant="secondary" icon={<Icons.EnvelopeSimple size={16} />}>
                    Contact Me
                  </ActionButton>
                </Link>
              </div>
            </div>

            <div className="col-span-5">
              <div className="atelier-frame mx-auto max-w-[370px]">
                <div className="atelier-frame-inner">
                  <img
                    src="/images/ezhilarasan-portrait.jpg"
                    alt="Portrait of Ezhilarasan M, Software Developer"
                    className="aspect-[4/4.2] w-full object-cover object-[50%_20%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Short Personal About */}
      <section className="border-t border-[var(--border-hairline)] py-16">
        <div className="desktop-container">
          <div className="grid grid-cols-12 items-start gap-12">
            <div className="col-span-4 space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-link)]">
                About
              </p>
              <h2 className="font-display text-2xl font-medium tracking-tight text-[var(--text-primary)]">
                Background &amp; engineering mindset
              </h2>
            </div>

            <div className="col-span-8 max-w-2xl space-y-5">
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                I&apos;m {profile.name}, a Computer Science &amp; Engineering undergraduate in
                Tamil Nadu focused on taking real software from careful system design through
                deployment. My work ranges from fast customer-facing storefronts and institutional
                web tools to privacy-aware backend workflows.
              </p>
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                I care about clarity over visual noise—clean data modeling, responsive layouts
                that respect mobile screens as much as desktops, and maintainable TypeScript and
                Python codebases built to hold up under real use.
              </p>

              <div className="pt-1">
                <Link
                  href="/experience"
                  className="group inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent-link)]"
                >
                  <span>Explore full experience &amp; education</span>
                  <Icons.ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What I Do — Three Concise Pillars */}
      <section className="border-t border-[var(--border-hairline)] py-16">
        <div className="desktop-container space-y-10">
          <div className="flex items-end justify-between gap-6">
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-link)]">
                What I Do
              </p>
              <h2 className="font-display text-3xl font-medium tracking-tight text-[var(--text-primary)]">
                Three areas where I build most
              </h2>
            </div>
            <Link
              href="/skills"
              className="group inline-flex shrink-0 items-center gap-2 font-mono text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent-link)]"
            >
              <span>View technical skills</span>
              <Icons.ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-10">
            {HOME_EXPERTISE_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="space-y-3.5 border-t border-[var(--border-strong)] pt-5"
              >
                <div className="flex items-center justify-between text-[var(--text-muted)]">
                  <span className="font-mono text-xs font-medium text-[var(--accent-link)]">
                    {pillar.index}
                  </span>
                  {renderPillarIcon(pillar.iconKey)}
                </div>

                <h3 className="font-display text-xl font-medium tracking-tight text-[var(--text-primary)]">
                  {pillar.title}
                </h3>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pillar.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-8 border-t border-[var(--border-hairline)] pt-6 text-xs">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 font-mono font-medium text-[var(--text-primary)] hover:text-[var(--accent-link)]"
            >
              <span>Browse Projects Archive</span>
              <Icons.ArrowRight
                size={13}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/certifications"
              className="group inline-flex items-center gap-2 font-mono font-medium text-[var(--text-secondary)] hover:text-[var(--accent-link)]"
            >
              <span>View Certifications</span>
              <Icons.ArrowRight
                size={13}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/resume"
              className="group inline-flex items-center gap-2 font-mono font-medium text-[var(--text-secondary)] hover:text-[var(--accent-link)]"
            >
              <span>Read Resume</span>
              <Icons.ArrowRight
                size={13}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Clean Closing Contact Section */}
      <section className="border-t border-[var(--border-hairline)] py-16">
        <div className="desktop-container">
          <div className="grid grid-cols-12 items-start gap-12">
            <div className="col-span-6 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-link)]">
                Contact
              </p>
              <h2 className="font-display text-3xl font-medium tracking-tight text-[var(--text-primary)]">
                Let&apos;s build or collaborate together.
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                Open to software engineering internships, technical discussions, and freelance
                product development. Reach out through the dedicated inquiry page or directly
                via any channel beside.
              </p>
              <div className="pt-1">
                <Link href="/contact">
                  <ActionButton variant="primary">Contact Me</ActionButton>
                </Link>
              </div>
            </div>

            <div className="col-span-6 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] text-sm">
              <div className="flex items-center justify-between gap-4 py-4">
                <span className="font-mono text-xs text-[var(--text-muted)]">Email</span>
                <div className="flex items-center gap-3">
                  <a
                    href={`mailto:${profile.emailPrimary}`}
                    className="font-mono text-xs text-[var(--text-primary)] hover:text-[var(--accent-link)]"
                  >
                    {profile.emailPrimary}
                  </a>
                  <button
                    type="button"
                    onClick={copyPrimaryEmail}
                    aria-label="Copy primary email"
                    className="inline-flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-1 font-mono text-[10px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    {copiedEmail ? <Icons.Check size={12} /> : <Icons.Copy size={12} />}
                    <span>{copiedEmail ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <span className="font-mono text-xs text-[var(--text-muted)]">WhatsApp</span>
                <a
                  href="https://wa.me/918754263278"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-link)] hover:underline"
                >
                  <span>{profile.phone}</span>
                  <Icons.ArrowUpRight size={12} />
                </a>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <span className="font-mono text-xs text-[var(--text-muted)]">GitHub</span>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <span>github.com/rcbezhil18</span>
                  <Icons.ArrowUpRight size={12} />
                </a>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <span className="font-mono text-xs text-[var(--text-muted)]">LinkedIn</span>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <span>linkedin.com/in/ezhilarasan--m</span>
                  <Icons.ArrowUpRight size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageSettle>
  );
}
