import { describe, expect, it } from "vitest";
import {
  sanitizeText,
  ProfileSchema,
  ProjectSchema,
  SkillSchema,
  CertificationSchema,
  ExperienceSchema,
  CompetitiveMetricSchema,
  ContactPayloadSchema,
} from "@/lib/validation";
import {
  PROFILE_SEED,
  PROJECTS_SEED,
  SKILLS_SEED,
  CERTIFICATIONS_SEED,
  EXPERIENCE_SEED,
  COMPETITIVE_METRICS_SEED,
} from "@/data/portfolio-seed";
import { buildWhatsAppHandoffUrl } from "@/lib/firestore-service";

describe("Portfolio 2.0 Data Seed Integrity", () => {
  it("validates PROFILE_SEED against strict ProfileSchema", () => {
    const parsed = ProfileSchema.safeParse(PROFILE_SEED);
    expect(parsed.success).toBe(true);
  });

  it("validates all 17 PROJECTS_SEED records against strict ProjectSchema", () => {
    expect(PROJECTS_SEED.length).toBe(17);
    for (const proj of PROJECTS_SEED) {
      const parsed = ProjectSchema.safeParse(proj);
      expect(parsed.success, `Project ${proj.id} failed validation`).toBe(true);
    }
  });

  it("validates all 22 SKILLS_SEED records against strict SkillSchema", () => {
    expect(SKILLS_SEED.length).toBe(22);
    for (const skill of SKILLS_SEED) {
      const parsed = SkillSchema.safeParse(skill);
      expect(parsed.success, `Skill ${skill.id} failed validation`).toBe(true);
    }
  });

  it("validates all 40 CERTIFICATIONS_SEED records against strict CertificationSchema", () => {
    expect(CERTIFICATIONS_SEED.length).toBe(40);
    for (const cert of CERTIFICATIONS_SEED) {
      const parsed = CertificationSchema.safeParse(cert);
      expect(parsed.success, `Certification ${cert.id} failed validation`).toBe(true);
    }
  });

  it("validates all 9 EXPERIENCE_SEED records against strict ExperienceSchema", () => {
    expect(EXPERIENCE_SEED.length).toBe(9);
    for (const exp of EXPERIENCE_SEED) {
      const parsed = ExperienceSchema.safeParse(exp);
      expect(parsed.success, `Experience ${exp.id} failed validation`).toBe(true);
    }
  });

  it("validates both COMPETITIVE_METRICS_SEED records against strict CompetitiveMetricSchema", () => {
    expect(COMPETITIVE_METRICS_SEED.length).toBe(2);
    for (const metric of COMPETITIVE_METRICS_SEED) {
      const parsed = CompetitiveMetricSchema.safeParse(metric);
      expect(parsed.success, `Metric ${metric.id} failed validation`).toBe(true);
    }
  });
});

describe("Security & Untrusted Input Validation", () => {
  it("sanitizes angle brackets, null bytes, and leading/trailing spaces", () => {
    const dirty = "  <script>alert('xss')</script>\u0000Hello Ezhil  ";
    const cleaned = sanitizeText(dirty);
    expect(cleaned).toBe("scriptalert('xss')/scriptHello Ezhil");
    expect(cleaned.includes("<")).toBe(false);
    expect(cleaned.includes(">")).toBe(false);
    expect(cleaned.includes("\u0000")).toBe(false);
  });

  it("accepts a valid DPDP-consented contact payload", () => {
    const result = ContactPayloadSchema.safeParse({
      name: "Recruiter Team",
      email: "talent@example.com",
      subject: "Full Stack Internship Interview",
      phone: "+91 98765 43210",
      message: "Hello Ezhilarasan, we reviewed your live systems and would like to schedule an interview.",
      preferredMethod: "email",
      dpdpConsent: true,
      website: "",
      utmSource: "linkedin",
    });
    expect(result.success).toBe(true);
  });

  it("rejects untrusted contact payload without explicit DPDP consent", () => {
    const result = ContactPayloadSchema.safeParse({
      name: "Test User",
      email: "user@example.com",
      subject: "Project Inquiry",
      message: "Testing inquiry submission without consent toggle checked.",
      preferredMethod: "whatsapp",
      dpdpConsent: false,
    });
    expect(result.success).toBe(false);
  });

  it("rejects untrusted contact payload with unexpected extra fields (.strict anti-injection)", () => {
    const result = ContactPayloadSchema.safeParse({
      name: "Attacker",
      email: "attacker@example.com",
      subject: "Privilege Escalation Test",
      message: "Trying to inject admin or approved fields into public form.",
      dpdpConsent: true,
      isAdmin: true,
      status: "reviewed",
    });
    expect(result.success).toBe(false);
  });

  it("rejects unsafe javascript: or protocol-relative URLs in ProjectSchema", () => {
    const sample = { ...PROJECTS_SEED[0], liveUrl: "javascript:alert(1)" };
    expect(ProjectSchema.safeParse(sample).success).toBe(false);

    const protoRel = { ...PROJECTS_SEED[0], githubUrl: "//evil.example.com/payload" };
    expect(ProjectSchema.safeParse(protoRel).success).toBe(false);

    const badSlug = { ...PROJECTS_SEED[0], id: "INVALID_Slug!" };
    expect(ProjectSchema.safeParse(badSlug).success).toBe(false);
  });

  it("rejects out-of-range skill proficiency values", () => {
    const tooHigh = { ...SKILLS_SEED[0], proficiency: 101 };
    const tooLow = { ...SKILLS_SEED[0], proficiency: 0 };
    expect(SkillSchema.safeParse(tooHigh).success).toBe(false);
    expect(SkillSchema.safeParse(tooLow).success).toBe(false);
  });

  it("builds valid WhatsApp handoff URL targeting verified number", () => {
    const url = buildWhatsAppHandoffUrl({
      name: "Anitha <HR>",
      subject: "Backend Role",
      message: "Interested in scheduling a technical round.",
    });
    expect(url.startsWith("https://wa.me/918754263278?text=")).toBe(true);
    expect(decodeURIComponent(url)).toContain("Anitha HR");
  });
});
