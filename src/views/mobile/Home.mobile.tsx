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
import { LightboxModal } from "@/components/shared/MotionPrimitives";

export function HomeMobile() {
  const { bundle } = useAppRuntime();
  const { profile, projects, skills, experience, certifications } = bundle;

  const featuredSeven = getCuratedHomepageProjects(projects);
  const skillGroups = buildCuratedSkillGroups(skills, projects);
  const highlightedCerts = getCuratedHomepageCertifications(certifications);
  const curatedExperience = experience.slice(0, 4);

  const [lightbox, setLightbox] = useState<{
    url: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  return (
    <div className="space-y-10 pb-6">
      {/* 1. Purpose-Designed Mobile & Tablet Hero (Single Portrait Fully Visible Above Dock) */}
      <section className="mobile-container pt-4">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
          <div className="space-y-3.5 md:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
              <span className="h-2 w-2 rounded-full bg-[var(--status-live-dot)]" aria-hidden="true" />
              <span>{profile.location}</span>
              <span>·</span>
              <span>CSE &apos;28</span>
            </div>

            <h1 className="font-display text-[1.85rem] leading-[1.08] font-medium tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
              Engineering dependable web platforms &amp; applied AI systems.
            </h1>

            <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              <strong className="font-semibold text-[var(--text-primary)]">{profile.name}</strong> —
              building production client storefronts, PostgreSQL &amp; Firestore architectures, and
              edge AI tools at <span className="font-mono text-[var(--text-primary)]">ezhil.tech</span>.
            </p>
          </div>

          <div className="md:col-span-5">
            <div className="atelier-frame mx-auto max-w-[270px] sm:max-w-[320px] md:max-w-none">
              <div className="atelier-frame-inner">
                <img
                  src="/images/ezhilarasan-portrait.jpg"
                  alt="Portrait of Ezhilarasan M, Full-Stack Developer"
                  className="aspect-[4/3.3] w-full object-cover object-[50%_18%] md:aspect-[4/4.2]"
                />
              </div>
              <div className="flex items-center justify-between px-2.5 pt-1.5 pb-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                <span>{profile.name}</span>
                <span>ezhil.tech</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 md:col-span-12">
            <div className="grid grid-cols-2 gap-2.5 sm:max-w-md">
              <Link href="/projects">
                <ActionButton variant="primary" size="sm" className="min-h-[44px] w-full justify-center">
                  Explore Projects
                </ActionButton>
              </Link>
              <Link href="/resume">
                <ActionButton
                  variant="secondary"
                  size="sm"
                  icon={<Icons.FileText size={15} />}
                  className="min-h-[44px] w-full justify-center"
                >
                  Resume
                </ActionButton>
              </Link>
            </div>

            <p className="border-t border-[var(--border-hairline)] pt-2.5 font-mono text-[11px] text-[var(--text-muted)]">
              Next.js · React · TypeScript · PostgreSQL · Cloud Firestore · Python
            </p>
          </div>
        </div>
      </section>

      {/* 2. Featured Work — Strictly 7 Strongest Projects */}
      <section className="border-t border-[var(--border-hairline)] pt-9">
        <div className="mobile-container space-y-5">
          <div className="flex items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-link)]">
                01 / Featured Work
              </p>
              <h2 className="font-display text-2xl font-medium tracking-tight text-[var(--text-primary)]">
                Seven selected builds
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1 font-mono text-xs font-medium text-[var(--accent-link)]"
            >
              <span>All {projects.length}</span>
              <Icons.ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {featuredSeven.map((proj, idx) => (
              <article
                key={proj.id}
                className={`atelier-panel flex flex-col justify-between p-3.5 ${
                  idx === 0 ? "md:col-span-2" : ""
                }`}
              >
                <div className="space-y-3">
                  <div className="atelier-frame">
                    <Link
                      href={getProjectHref(proj.id)}
                      className="atelier-frame-inner block"
                      aria-label={`Inspect ${proj.title}`}
                    >
                      <img
                        src={proj.previewImage}
                        alt={`${proj.title} screenshot`}
                        loading={idx === 0 ? "eager" : "lazy"}
                        decoding="async"
                        className={`w-full object-cover object-top ${
                          idx === 0 ? "aspect-[16/9]" : "aspect-[16/10]"
                        }`}
                      />
                    </Link>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-xs font-semibold text-[var(--accent-link)]">
                      0{idx + 1}
                    </span>
                    <span className="atelier-tag">{proj.organization}</span>
                    {proj.badge && <span className="atelier-award-badge">{proj.badge}</span>}
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-medium text-[var(--text-primary)]">
                      <Link href={getProjectHref(proj.id)}>{proj.title}</Link>
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {proj.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {proj.techStack.slice(0, 4).map((tech) => (
                      <span key={tech} className="atelier-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
                  <Link
                    href={getProjectHref(proj.id)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-[var(--text-primary)]"
                  >
                    <span>Case study</span>
                    <Icons.ArrowRight size={13} />
                  </Link>
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 font-mono text-xs text-[var(--accent-link)]"
                    >
                      <span>Live site</span>
                      <Icons.ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <Link href="/projects" className="block">
            <ActionButton variant="secondary" className="w-full justify-center">
              View All {projects.length} Projects
            </ActionButton>
          </Link>
        </div>
      </section>

      {/* 3. Categorized Technical Skills (Zero Invented Percentages) */}
      <section className="border-t border-[var(--border-hairline)] pt-9">
        <div className="mobile-container space-y-5">
          <div className="flex items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-link)]">
                02 / Technical Skills
              </p>
              <h2 className="font-display text-2xl font-medium tracking-tight text-[var(--text-primary)]">
                Verified stack by domain
              </h2>
            </div>
            <Link
              href="/skills"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1 font-mono text-xs font-medium text-[var(--accent-link)]"
            >
              <span>Matrix</span>
              <Icons.ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div
                key={group.id}
                className="space-y-2.5 border-t border-[var(--border-strong)] pt-3.5"
              >
                <h3 className="font-display text-base font-medium text-[var(--text-primary)]">
                  {group.title}
                </h3>
                <ul className="space-y-1.5">
                  {group.items.slice(0, 5).map((item) => (
                    <li
                      key={item.name}
                      className="flex items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-1 text-xs"
                    >
                      <span className="font-medium text-[var(--text-primary)]">{item.name}</span>
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">
                        {item.context}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Experience Highlights */}
      <section className="border-t border-[var(--border-hairline)] pt-9">
        <div className="mobile-container space-y-5">
          <div className="flex items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-link)]">
                03 / Experience
              </p>
              <h2 className="font-display text-2xl font-medium tracking-tight text-[var(--text-primary)]">
                Engineering timeline
              </h2>
            </div>
            <Link
              href="/experience"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1 font-mono text-xs font-medium text-[var(--accent-link)]"
            >
              <span>All records</span>
              <Icons.ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {curatedExperience.map((item) => (
              <article key={item.id} className="atelier-panel space-y-2.5 p-4">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="tabular-nums text-[var(--accent-link)]">{item.period}</span>
                  {item.highlight && <span className="atelier-award-badge">{item.highlight}</span>}
                </div>
                <h3 className="font-display text-base font-medium text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-[var(--text-secondary)]">
                  {item.organization} · {item.location}
                </p>
                <p className="line-clamp-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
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
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-xs text-[var(--accent-link)]"
                  >
                    <Icons.Eye size={14} />
                    <span>Inspect proof photo</span>
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Selected Certifications (6 Strongest Highlights) */}
      <section className="border-t border-[var(--border-hairline)] pt-9">
        <div className="mobile-container space-y-5">
          <div className="flex items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-link)]">
                04 / Certifications
              </p>
              <h2 className="font-display text-2xl font-medium tracking-tight text-[var(--text-primary)]">
                Selected credentials
              </h2>
            </div>
            <Link
              href="/certifications"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1 font-mono text-xs font-medium text-[var(--accent-link)]"
            >
              <span>All {certifications.length}</span>
              <Icons.ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlightedCerts.map((cert) => (
              <article key={cert.id} className="atelier-panel flex flex-col justify-between p-3.5">
                <div className="space-y-2.5">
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
                    <p className="font-mono text-[10px] text-[var(--text-muted)]">
                      {cert.issuer} · {cert.period}
                    </p>
                    <h3 className="font-display text-sm font-medium text-[var(--text-primary)]">
                      {cert.title}
                    </h3>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5 text-xs">
                  <span className="font-mono text-[10px] text-[var(--accent-award)]">
                    {cert.scoreOrLevel || cert.duration}
                  </span>
                  {cert.pdfUrl ? (
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[var(--accent-link)]"
                    >
                      Open PDF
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
                      className="font-medium text-[var(--accent-link)]"
                    >
                      Inspect
                    </button>
                  ) : null}
                </div>
              </article>
            ))}
          </div>

          <Link href="/certifications" className="block">
            <ActionButton variant="secondary" className="w-full justify-center">
              View All {certifications.length} Certifications
            </ActionButton>
          </Link>
        </div>
      </section>

      {/* 6. Mobile Contact Section */}
      <section className="border-t border-[var(--border-hairline)] pt-9">
        <div className="mobile-container space-y-5">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-link)]">
              05 / Contact
            </p>
            <h2 className="font-display text-2xl font-medium tracking-tight text-[var(--text-primary)]">
              Start a conversation
            </h2>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              Reach out for software engineering roles, freelance builds, or technical collaborations.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href="https://wa.me/918754263278"
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-touch-target inline-flex items-center justify-center gap-2 rounded-lg bg-[#15803D] px-3 text-xs font-medium text-white"
            >
              <Icons.WhatsappLogo size={16} />
              <span>WhatsApp</span>
            </a>
            <a
              href={`mailto:${profile.emailPrimary}`}
              className="mobile-touch-target inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-primary)]"
            >
              <Icons.EnvelopeSimple size={16} />
              <span>Email</span>
            </a>
          </div>

          <div className="atelier-panel p-4 sm:p-5">
            <ContactInquiryForm compact />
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
