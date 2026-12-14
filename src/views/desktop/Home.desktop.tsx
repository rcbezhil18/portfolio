"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAppRuntime } from "@/lib/viewport";
import {
  buildCuratedSkillGroups,
  getCuratedHomepageCertifications,
  getCuratedHomepageProjects,
  getProjectHref,
} from "@/lib/portfolio-curation";
import { ActionButton, Icons } from "@/components/shared/BrandIcons";
import { CertificationPreviewPlate } from "@/components/shared/CertificationVisual";
import { ContactInquiryForm } from "@/components/shared/ContactInquiryForm";
import { LightboxModal, Reveal } from "@/components/shared/MotionPrimitives";

export function HomeDesktop() {
  const { bundle } = useAppRuntime();
  const { profile, projects, skills, experience, certifications, competitive } = bundle;

  const featuredSeven = getCuratedHomepageProjects(projects);
  const leadProject = featuredSeven[0];
  const showcasePair = featuredSeven.slice(1, 3);
  const catalogFour = featuredSeven.slice(3, 7);

  const skillGroups = buildCuratedSkillGroups(skills, projects);
  const highlightedCerts = getCuratedHomepageCertifications(certifications);
  const curatedExperience = experience.slice(0, 5);
  const leetcodeMetric = competitive.find((m) => m.platform.toLowerCase().includes("leetcode"));

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [lightbox, setLightbox] = useState<{
    url: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  const copyPrimaryEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.emailPrimary);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard restricted
    }
  };

  return (
    <div className="min-w-0">
      {/* 1. Asymmetric Editorial Hero */}
      <section className="desktop-hero-stage">
        <div className="desktop-container">
          <div className="grid grid-cols-12 items-center gap-12">
            <div className="col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 font-mono text-xs text-[var(--text-muted)]">
                <span className="h-2 w-2 rounded-full bg-[var(--status-live-dot)]" aria-hidden="true" />
                <span>{profile.location}</span>
                <span>·</span>
                <span>B.E. CSE &apos;28</span>
                <span>·</span>
                <span>{profile.availabilityBadge}</span>
              </div>

              <h1 className="font-display text-[3.35rem] leading-[1.05] font-medium tracking-[-0.035em] text-[var(--text-primary)]">
                Engineering dependable web platforms &amp; applied AI systems.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
                I&apos;m <strong className="font-semibold text-[var(--text-primary)]">{profile.name}</strong> —
                a Computer Science &amp; Engineering student designing full-stack client storefronts,
                PostgreSQL &amp; Firestore architectures, and edge computer vision tools from{" "}
                <span className="font-mono text-sm text-[var(--text-primary)]">ezhil.tech</span>.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link href="/projects">
                  <ActionButton variant="primary">Explore Projects</ActionButton>
                </Link>
                <Link href="/resume">
                  <ActionButton variant="secondary" icon={<Icons.FileText size={16} />}>
                    Resume
                  </ActionButton>
                </Link>

                <div className="ml-2 flex items-center gap-2 border-l border-[var(--border-hairline)] pl-4">
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    <Icons.GithubLogo size={18} />
                  </a>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    <Icons.LinkedinLogo size={18} />
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-hairline)] pt-5 font-mono text-xs text-[var(--text-muted)]">
                <span>TypeScript · Next.js · React 19</span>
                <span>Node.js · PostgreSQL · Cloud Firestore</span>
                <span>Python · Gemini Vision · MediaPipe WASM</span>
              </div>
            </div>

            <div className="col-span-5">
              <div className="atelier-frame mx-auto max-w-[420px]">
                <div className="atelier-frame-inner">
                  <img
                    src="/images/ezhilarasan-portrait.jpg"
                    alt="Portrait of Ezhilarasan M, Full-Stack Developer"
                    className="aspect-[4/4.2] w-full object-cover object-[50%_20%]"
                  />
                </div>
                <div className="flex items-center justify-between px-3 pt-2.5 pb-1 font-mono text-[11px] text-[var(--text-muted)]">
                  <span>{profile.name}</span>
                  <span>ezhil.tech · Class of 2028</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Selected Work — Curated 7 Strongest Projects */}
      <section className="desktop-section-band">
        <div className="desktop-container space-y-12">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-link)]">
                  01 / Featured Work
                </p>
                <h2 className="font-display text-3xl font-medium tracking-tight text-[var(--text-primary)]">
                  Seven production systems, internship deliverables &amp; award builds
                </h2>
              </div>
              <Link
                href="/projects"
                className="group inline-flex shrink-0 items-center gap-2 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-link)]"
              >
                <span>View all {projects.length} projects</span>
                <Icons.ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>

          {/* 01 Lead Full-Width Asymmetric Split */}
          {leadProject && (
            <Reveal delay={0.04}>
              <article className="grid grid-cols-12 items-center gap-8 border-t border-[var(--border-hairline)] pt-8">
                <div className="col-span-7">
                  <div className="atelier-frame group">
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          url: leadProject.previewImage,
                          title: leadProject.title,
                          subtitle: leadProject.organization,
                        })
                      }
                      className="atelier-frame-inner block w-full text-left"
                      aria-label={`Inspect preview screenshot of ${leadProject.title}`}
                    >
                      <img
                        src={leadProject.previewImage}
                        alt={`${leadProject.title} interface screenshot`}
                        loading="eager"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                      />
                    </button>
                  </div>
                </div>

                <div className="col-span-5 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-[var(--accent-link)]">
                      01
                    </span>
                    <span className="atelier-live-badge">{leadProject.organization}</span>
                    {leadProject.badge && (
                      <span className="atelier-award-badge">{leadProject.badge}</span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-medium tracking-tight text-[var(--text-primary)]">
                    {leadProject.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {leadProject.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {leadProject.techStack.slice(0, 6).map((tech) => (
                      <span key={tech} className="atelier-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      href={getProjectHref(leadProject.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent-link)]"
                    >
                      <span>Read engineering case study</span>
                      <Icons.ArrowRight size={14} />
                    </Link>
                    {leadProject.liveUrl && (
                      <a
                        href={leadProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-link)] hover:underline"
                      >
                        <span>Live deployment</span>
                        <Icons.ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* 02 & 03 Twin Editorial Feature Plates */}
          {showcasePair.length > 0 && (
            <div className="grid grid-cols-2 gap-8 border-t border-[var(--border-hairline)] pt-10">
              {showcasePair.map((proj, idx) => (
                <Reveal key={proj.id} delay={idx * 0.06}>
                  <article className="flex h-full flex-col justify-between space-y-5">
                    <div className="space-y-4">
                      <div className="atelier-frame group">
                        <Link
                          href={getProjectHref(proj.id)}
                          className="atelier-frame-inner block"
                          aria-label={`View ${proj.title} case study`}
                        >
                          <img
                            src={proj.previewImage}
                            alt={`${proj.title} screenshot`}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                          />
                        </Link>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[var(--accent-link)]">
                          0{idx + 2}
                        </span>
                        <span className="atelier-tag">{proj.category}</span>
                        {proj.badge && <span className="atelier-award-badge">{proj.badge}</span>}
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="font-display text-xl font-medium tracking-tight text-[var(--text-primary)]">
                          <Link href={getProjectHref(proj.id)} className="hover:text-[var(--accent-link)]">
                            {proj.title}
                          </Link>
                        </h3>
                        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                          {proj.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 border-t border-[var(--border-hairline)] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {proj.techStack.slice(0, 5).map((tech) => (
                          <span key={tech} className="atelier-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <Link
                          href={getProjectHref(proj.id)}
                          className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)] hover:text-[var(--accent-link)]"
                        >
                          <span>Case study</span>
                          <Icons.ArrowRight size={13} />
                        </Link>
                        <div className="flex items-center gap-3 font-mono text-[var(--text-muted)]">
                          {proj.liveUrl && (
                            <a
                              href={proj.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                            >
                              <span>Live</span>
                              <Icons.ArrowUpRight size={12} />
                            </a>
                          )}
                          {proj.githubUrl && (
                            <a
                              href={proj.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                            >
                              <span>GitHub</span>
                              <Icons.ArrowUpRight size={12} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {/* 04 to 07 Structured 2x2 Production Ledger */}
          {catalogFour.length > 0 && (
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-[var(--border-hairline)] pt-10">
              {catalogFour.map((proj, idx) => (
                <Reveal key={proj.id} delay={idx * 0.04}>
                  <article className="grid grid-cols-12 items-start gap-5">
                    <div className="col-span-5">
                      <div className="atelier-frame group">
                        <Link href={getProjectHref(proj.id)} className="atelier-frame-inner block">
                          <img
                            src={proj.previewImage}
                            alt={`${proj.title} screenshot`}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                          />
                        </Link>
                      </div>
                    </div>

                    <div className="col-span-7 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[var(--accent-link)]">
                          0{idx + 4}
                        </span>
                        <span className="font-mono text-[11px] text-[var(--text-muted)]">
                          {proj.organization}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-medium text-[var(--text-primary)]">
                        <Link href={getProjectHref(proj.id)} className="hover:text-[var(--accent-link)]">
                          {proj.title}
                        </Link>
                      </h3>

                      <p className="line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {proj.subtitle}
                      </p>

                      <div className="flex flex-wrap gap-1">
                        {proj.techStack.slice(0, 4).map((tech) => (
                          <span key={tech} className="atelier-tag">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 pt-1 text-xs">
                        <Link
                          href={getProjectHref(proj.id)}
                          className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] hover:text-[var(--accent-link)]"
                        >
                          <span>Case study</span>
                          <Icons.ArrowRight size={12} />
                        </Link>
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                          >
                            <span>Live</span>
                            <Icons.ArrowUpRight size={11} />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-6">
            <p className="text-xs text-[var(--text-muted)]">
              Showing curated top 7 systems on homepage. Explore all {projects.length} builds including
              early academic foundations in the full archive.
            </p>
            <Link href="/projects">
              <ActionButton variant="secondary" size="sm">
                View All Projects
              </ActionButton>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Technical Skills — Categorized Capabilities (Zero Invented Percentages) */}
      <section className="desktop-section-band">
        <div className="desktop-container space-y-10">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-link)]">
                  02 / Technical Skills
                </p>
                <h2 className="font-display text-3xl font-medium tracking-tight text-[var(--text-primary)]">
                  Languages, frameworks &amp; infrastructure grounded in shipped builds
                </h2>
              </div>
              <Link
                href="/skills"
                className="group inline-flex shrink-0 items-center gap-2 font-mono text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent-link)]"
              >
                <span>Open skills matrix</span>
                <Icons.ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-3 gap-x-8 gap-y-9">
            {skillGroups.map((group, idx) => (
              <Reveal key={group.id} delay={idx * 0.04}>
                <div className="space-y-4 border-t border-[var(--border-strong)] pt-5">
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-medium text-[var(--text-primary)]">
                      {group.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {group.summary}
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-baseline justify-between gap-3 border-b border-[var(--border-hairline)] pb-1.5 text-xs"
                      >
                        <span className="font-medium text-[var(--text-primary)]">{item.name}</span>
                        <span className="font-mono text-[11px] text-[var(--text-muted)]">
                          {item.context}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Experience & Recognition Timeline */}
      <section className="desktop-section-band">
        <div className="desktop-container">
          <div className="grid grid-cols-12 gap-12">
            <div className="col-span-4 space-y-5">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-link)]">
                  03 / Experience &amp; Milestones
                </p>
                <h2 className="font-display text-3xl font-medium tracking-tight text-[var(--text-primary)]">
                  Internship, production freelance &amp; hackathon recognitions
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  Pursuing {profile.programme} {profile.department} ({profile.studyPeriod}) at{" "}
                  {profile.institution} alongside live client software deliveries.
                </p>
              </div>

              <div className="atelier-panel space-y-2.5 p-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)]">Academic standing</span>
                  <span className="font-mono font-medium tabular-nums text-[var(--text-primary)]">
                    CGPA {profile.cgpa}
                  </span>
                </div>
                {leetcodeMetric && (
                  <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2">
                    <span className="text-[var(--text-muted)]">{leetcodeMetric.platform}</span>
                    <span className="font-mono font-medium tabular-nums text-[var(--text-primary)]">
                      {leetcodeMetric.headlineValue} solved · {leetcodeMetric.percentileOrBadge}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2">
                  <span className="text-[var(--text-muted)]">IEEE Student ID</span>
                  <span className="font-mono tabular-nums text-[var(--text-primary)]">
                    {profile.ieeeMemberId}
                  </span>
                </div>
              </div>

              <Link href="/experience" className="inline-block">
                <ActionButton variant="secondary" size="sm">
                  View Full Timeline &amp; Evidence
                </ActionButton>
              </Link>
            </div>

            <div className="col-span-8 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
              {curatedExperience.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.04}>
                  <article className="grid grid-cols-12 gap-4 py-6">
                    <div className="col-span-4 space-y-1">
                      <p className="font-mono text-xs font-medium tabular-nums text-[var(--accent-link)]">
                        {item.period}
                      </p>
                      <p className="text-xs font-medium text-[var(--text-primary)]">
                        {item.organization}
                      </p>
                      <p className="text-[11px] text-[var(--text-muted)]">{item.location}</p>
                    </div>

                    <div className="col-span-8 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-medium text-[var(--text-primary)]">
                          {item.title}
                        </h3>
                        {item.highlight && (
                          <span className="atelier-award-badge">{item.highlight}</span>
                        )}
                      </div>

                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {item.skills.slice(0, 4).map((skillName) => (
                          <span key={skillName} className="atelier-tag">
                            {skillName}
                          </span>
                        ))}
                        {item.evidenceImage && (
                          <button
                            type="button"
                            onClick={() =>
                              setLightbox({
                                url: item.evidenceImage!,
                                title: item.title,
                                subtitle: `${item.organization} · ${item.period}`,
                              })
                            }
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent-link)] hover:underline"
                          >
                            <Icons.Eye size={13} />
                            <span>Inspect proof</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Certifications — Strictly 6 Strongest Highlights */}
      <section className="desktop-section-band">
        <div className="desktop-container space-y-10">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-link)]">
                  04 / Featured Certifications
                </p>
                <h2 className="font-display text-3xl font-medium tracking-tight text-[var(--text-primary)]">
                  Selected technical credentials &amp; proctored evaluations
                </h2>
              </div>
              <Link
                href="/certifications"
                className="group inline-flex shrink-0 items-center gap-2 font-mono text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent-link)]"
              >
                <span>View all {certifications.length} certifications</span>
                <Icons.ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-3 gap-6">
            {highlightedCerts.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.04}>
                <article className="atelier-panel flex h-full flex-col justify-between p-4">
                  <div className="space-y-3.5">
                    <CertificationPreviewPlate
                      cert={cert}
                      onInspectImage={(c) =>
                        setLightbox({
                          url: c.previewImage!,
                          title: c.title,
                          subtitle: `${c.issuer} · ${c.period}`,
                        })
                      }
                    />

                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                        <span>{cert.issuer}</span>
                        <span className="tabular-nums">{cert.period}</span>
                      </div>
                      <h3 className="font-display text-base font-medium text-[var(--text-primary)]">
                        {cert.title}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-xs">
                    <span className="font-mono text-[11px] text-[var(--accent-award)]">
                      {cert.scoreOrLevel || cert.duration}
                    </span>
                    {cert.pdfUrl ? (
                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[var(--accent-link)] hover:underline"
                      >
                        <span>Open PDF</span>
                        <Icons.ArrowUpRight size={12} />
                      </a>
                    ) : cert.previewImage ? (
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            url: cert.previewImage!,
                            title: cert.title,
                            subtitle: `${cert.issuer} · ${cert.period}`,
                          })
                        }
                        className="inline-flex items-center gap-1 font-medium text-[var(--accent-link)] hover:underline"
                      >
                        <span>Inspect scan</span>
                        <Icons.Eye size={12} />
                      </button>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Direct Contact & Collaboration Desk */}
      <section id="contact" className="desktop-section-band">
        <div className="desktop-container">
          <div className="grid grid-cols-12 gap-12">
            <div className="col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-link)]">
                  05 / Contact
                </p>
                <h2 className="font-display text-3xl font-medium tracking-tight text-[var(--text-primary)]">
                  Let&apos;s discuss engineering roles, internships, or custom software
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  Inquiries route to Cloud Firestore with Web3Forms email delivery and direct
                  WhatsApp handoff to <span className="font-mono">+91 87542 63278</span>.
                </p>
              </div>

              <div className="space-y-3 border-t border-[var(--border-hairline)] pt-5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--text-muted)]">Primary email</span>
                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${profile.emailPrimary}`}
                      className="font-mono text-[var(--text-primary)] hover:text-[var(--accent-link)]"
                    >
                      {profile.emailPrimary}
                    </a>
                    <button
                      type="button"
                      onClick={copyPrimaryEmail}
                      aria-label="Copy primary email"
                      className="inline-flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-1 font-mono text-[10px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      {copiedEmail ? <Icons.Check size={12} /> : <Icons.Copy size={12} />}
                      <span>{copiedEmail ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2.5">
                  <span className="text-[var(--text-muted)]">WhatsApp &amp; Phone</span>
                  <a
                    href="https://wa.me/918754263278"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[var(--accent-link)] hover:underline"
                  >
                    <Icons.WhatsappLogo size={14} />
                    <span>{profile.phone}</span>
                  </a>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2.5">
                  <span className="text-[var(--text-muted)]">GitHub</span>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    github.com/rcbezhil18
                  </a>
                </div>
              </div>
            </div>

            <div className="col-span-7">
              <div className="atelier-panel p-6 lg:p-8">
                <ContactInquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        imageUrl={lightbox?.url ?? null}
        title={lightbox?.title}
        subtitle={lightbox?.subtitle}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}
