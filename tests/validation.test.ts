import { describe, expect, it } from "vitest";
import {
  sanitizeText,
  BioSchema,
  ProjectSchema,
  SkillSchema,
  EducationSchema,
  CertificateSchema,
  GallerySchema,
  BlogSchema,
  ContactPayloadSchema,
} from "@/lib/validation";
import {
  CURATED_BIO,
  CURATED_BLOGS,
  CURATED_CERTIFICATES,
  CURATED_EDUCATION,
  CURATED_GALLERY,
  CURATED_PROJECTS,
  CURATED_SKILLS,
} from "@/data/curated-v1-seed";
import { buildWhatsAppHandoffUrl, getProjectDetailHref } from "@/lib/supabase";
import { GENERAL_RESUME, GENERAL_RESUME_PDF_HREF } from "@/data/general-resume";

describe("Cosmic v1 + Firebase Curated Data Integrity", () => {
  it("validates CURATED_BIO against BioSchema", () => {
    expect(BioSchema.safeParse(CURATED_BIO).success).toBe(true);
  });

  it("validates strictly 7 flagship CURATED_PROJECTS against ProjectSchema", () => {
    expect(CURATED_PROJECTS.length).toBe(7);
    for (const p of CURATED_PROJECTS) {
      expect(ProjectSchema.safeParse(p).success, `Project ${p.id} invalid`).toBe(true);
    }
  });

  it("validates CURATED_SKILLS against SkillSchema", () => {
    expect(CURATED_SKILLS.length).toBeGreaterThanOrEqual(12);
    for (const s of CURATED_SKILLS) {
      expect(SkillSchema.safeParse(s).success, `Skill ${s.id} invalid`).toBe(true);
    }
  });

  it("validates CURATED_EDUCATION against EducationSchema", () => {
    expect(CURATED_EDUCATION.length).toBeGreaterThanOrEqual(2);
    for (const e of CURATED_EDUCATION) {
      expect(EducationSchema.safeParse(e).success, `Education ${e.id} invalid`).toBe(true);
    }
  });

  it("validates strictly 8 verified CURATED_CERTIFICATES against CertificateSchema", () => {
    expect(CURATED_CERTIFICATES.length).toBe(8);
    for (const c of CURATED_CERTIFICATES) {
      expect(CertificateSchema.safeParse(c).success, `Certificate ${c.id} invalid`).toBe(true);
    }
  });

  it("validates CURATED_GALLERY and CURATED_BLOGS cleanly", () => {
    for (const g of CURATED_GALLERY) {
      expect(GallerySchema.safeParse(g).success, `Gallery ${g.id} invalid`).toBe(true);
    }
    for (const b of CURATED_BLOGS) {
      expect(BlogSchema.safeParse(b).success, `Blog ${b.slug} invalid`).toBe(true);
    }
  });
});

describe("Security, Routing & Contact Validation", () => {
  it("sanitizes untrusted XSS brackets and null bytes", () => {
    expect(sanitizeText("  <script>alert(1)</script>\u0000Hello  ")).toBe(
      "scriptalert(1)/scriptHello"
    );
  });

  it("resolves static seeded project slugs vs dynamic CMS view fallback", () => {
    expect(getProjectDetailHref("alamaari-interiors")).toBe("/projects/alamaari-interiors");
    expect(getProjectDetailHref("new-firestore-build")).toBe(
      "/projects/view?id=new-firestore-build"
    );
  });

  it("validates ContactPayloadSchema strictly, enforces DPDP consent, and rejects injected fields", () => {
    const valid = ContactPayloadSchema.safeParse({
      name: "Recruiter",
      email: "talent@example.com",
      subject: "Interview Invitation",
      phone: "+91 98765 43210",
      message: "Hello Ezhil, sharing role details.",
      method: "whatsapp",
      dpdpConsent: true,
      utmSource: "google",
      utmMedium: "organic",
    });
    expect(valid.success).toBe(true);

    const missingConsent = ContactPayloadSchema.safeParse({
      name: "Recruiter",
      email: "talent@example.com",
      subject: "Interview Invitation",
      message: "Hello Ezhil, sharing role details.",
      method: "email",
      dpdpConsent: false,
    });
    expect(missingConsent.success).toBe(false);

    const injected = ContactPayloadSchema.safeParse({
      name: "Attacker",
      email: "bad@example.com",
      subject: "Test",
      message: "Trying field injection.",
      dpdpConsent: true,
      isAdmin: true,
    });
    expect(injected.success).toBe(false);
  });

  it("rejects unsafe javascript: or protocol-relative URLs in ProjectSchema", () => {
    const base = { ...CURATED_PROJECTS[0] };
    expect(
      ProjectSchema.safeParse({ ...base, liveUrl: "javascript:alert(1)" }).success
    ).toBe(false);
    expect(
      ProjectSchema.safeParse({ ...base, githubUrl: "//evil.example/steal" }).success
    ).toBe(false);
  });

  it("builds valid WhatsApp handoff URL targeting verified phone number", () => {
    const url = buildWhatsAppHandoffUrl({
      name: "Anitha <HR>",
      subject: "SWE Intern",
      message: "Scheduling technical interview.",
    });
    expect(url.startsWith("https://wa.me/918754263278?text=")).toBe(true);
    expect(decodeURIComponent(url)).toContain("Anitha HR");
  });

  it("maps every General Resume project caseStudyRoute to a seeded project", () => {
    const projectIds = new Set(CURATED_PROJECTS.map((p) => p.id));
    expect(GENERAL_RESUME_PDF_HREF).toBe("/Ezhilarasan_M_Resume_General.pdf");
    for (const proj of GENERAL_RESUME.projects) {
      const slug = proj.caseStudyRoute.replace(/^\/projects\//, "");
      expect(projectIds.has(slug), `Broken route ${proj.caseStudyRoute}`).toBe(true);
    }
  });
});
