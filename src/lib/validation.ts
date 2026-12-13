import { z } from "zod";

const slugRegex = /^[a-z0-9-]+$/;
const urlOrPathSchema = z
  .string()
  .trim()
  .max(500)
  .refine(
    (val) => val === "" || /^(\/[^/].*|https?:\/\/[^\s/$.?#][^\s]*)$/.test(val),
    "Must be a valid http(s) URL or root-relative /path"
  );

export function sanitizeText(input: string): string {
  return input
    .replace(/[<>]/g, "")
    .replace(/\u0000/g, "")
    .trim();
}

export const ProfileSchema = z
  .object({
    id: z.string().trim().min(1).max(80).default("main"),
    name: z.string().trim().min(2).max(100),
    registerNumber: z.string().trim().min(2).max(40),
    programme: z.string().trim().min(2).max(120),
    department: z.string().trim().min(2).max(120),
    institution: z.string().trim().min(2).max(180),
    studyPeriod: z.string().trim().min(2).max(60),
    cgpa: z.string().trim().min(1).max(20),
    location: z.string().trim().min(2).max(120),
    emailPrimary: z.string().trim().email().max(160),
    emailAcademic: z.string().trim().email().max(160),
    phone: z.string().trim().min(5).max(24).regex(/^[+\d\s()-]+$/),
    githubUrl: z.string().trim().url().max(300),
    linkedinUrl: z.string().trim().url().max(300),
    ieeeMemberId: z.string().trim().min(2).max(40),
    availabilityBadge: z.string().trim().min(2).max(120),
    headline: z.string().trim().min(5).max(200),
    subheadline: z.string().trim().min(5).max(300),
    bio: z.string().trim().min(10).max(2000),
    careerObjective: z.string().trim().min(10).max(2000),
    lastUpdated: z.string().trim().min(4).max(60),
  })
  .strict();

export const ProjectSchema = z
  .object({
    id: z.string().trim().min(2).max(80).regex(slugRegex, "Slug must be lowercase kebab-case"),
    title: z.string().trim().min(2).max(160),
    subtitle: z.string().trim().min(2).max(200),
    track: z.enum(["industry", "major-hackathon", "academic-foundation"]),
    category: z.string().trim().min(2).max(80),
    period: z.string().trim().min(2).max(80),
    organization: z.string().trim().min(2).max(160),
    badge: z.string().trim().max(80).optional(),
    featured: z.boolean(),
    sortOrder: z.number().int().min(0).max(9999),
    tags: z.array(z.string().trim().min(1).max(40)).min(1).max(12),
    techStack: z.array(z.string().trim().min(1).max(60)).min(1).max(20),
    description: z.string().trim().min(10).max(2000),
    problem: z.string().trim().min(5).max(1500),
    solution: z.string().trim().min(5).max(1500),
    architecture: z.string().trim().min(5).max(1500),
    features: z.array(z.string().trim().min(1).max(240)).max(15),
    outcomes: z.array(z.string().trim().min(1).max(240)).max(15),
    sdgs: z.array(z.string().trim().min(1).max(24)).max(8),
    liveUrl: urlOrPathSchema.optional(),
    githubUrl: urlOrPathSchema.optional(),
    previewImage: urlOrPathSchema,
    evidenceImage: urlOrPathSchema.optional(),
    databaseSchema: z.string().trim().max(1500).optional(),
    flowDiagram: z.string().trim().max(1000).optional(),
  })
  .strict();

export const SkillSchema = z
  .object({
    id: z.string().trim().min(2).max(80).regex(slugRegex, "Slug must be lowercase kebab-case"),
    name: z.string().trim().min(1).max(100),
    category: z.enum(["languages", "frontend-3d", "backend-cloud", "applied-ai", "security-qa"]),
    categoryLabel: z.string().trim().min(2).max(80),
    proficiency: z.number().int().min(1).max(100),
    levelLabel: z.string().trim().min(2).max(40),
    years: z.string().trim().min(1).max(40),
    sortOrder: z.number().int().min(0).max(9999),
  })
  .strict();

export const CertificationSchema = z
  .object({
    id: z.string().trim().min(2).max(80).regex(slugRegex, "Slug must be lowercase kebab-case"),
    sNo: z.number().int().min(1).max(9999),
    title: z.string().trim().min(2).max(180),
    issuer: z.string().trim().min(2).max(120),
    period: z.string().trim().min(2).max(60),
    duration: z.string().trim().min(1).max(60),
    scoreOrLevel: z.string().trim().max(80).optional(),
    group: z.enum([
      "nptel-swayam",
      "cloud-ai",
      "dev-dsa",
      "enterprise-automation",
      "workshop",
      "membership",
    ]),
    sdgs: z.array(z.string().trim().min(1).max(24)).max(8),
    justification: z.string().trim().min(5).max(500),
    credentialUrl: urlOrPathSchema.optional(),
    previewImage: urlOrPathSchema.optional(),
    pdfUrl: urlOrPathSchema.optional(),
    sortOrder: z.number().int().min(0).max(9999),
  })
  .strict();

export const ExperienceSchema = z
  .object({
    id: z.string().trim().min(2).max(80).regex(slugRegex, "Slug must be lowercase kebab-case"),
    type: z.enum([
      "internship",
      "education",
      "hackathon",
      "competition",
      "leadership",
      "peer-teaching",
      "paper",
    ]),
    title: z.string().trim().min(2).max(180),
    organization: z.string().trim().min(2).max(180),
    location: z.string().trim().min(2).max(120),
    period: z.string().trim().min(2).max(80),
    highlight: z.string().trim().max(120).optional(),
    description: z.string().trim().min(10).max(1500),
    skills: z.array(z.string().trim().min(1).max(60)).max(20),
    sdgs: z.array(z.string().trim().min(1).max(24)).max(8),
    evidenceImage: urlOrPathSchema.optional(),
    liveUrl: urlOrPathSchema.optional(),
    sortOrder: z.number().int().min(0).max(9999),
  })
  .strict();

export const CompetitiveMetricSchema = z
  .object({
    id: z.string().trim().min(2).max(80).regex(slugRegex),
    platform: z.string().trim().min(2).max(120),
    headlineValue: z.string().trim().min(1).max(40),
    headlineLabel: z.string().trim().min(2).max(80),
    percentileOrBadge: z.string().trim().min(2).max(80),
    profileUrl: urlOrPathSchema.optional(),
    breakdown: z
      .array(
        z.object({
          label: z.string().trim().min(1).max(40),
          value: z.string().trim().min(1).max(40),
        })
      )
      .min(1)
      .max(8),
    sortOrder: z.number().int().min(0).max(9999),
  })
  .strict();

export const ContactPayloadSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
    email: z.string().trim().email("Please enter a valid email address").max(160),
    subject: z.string().trim().min(3, "Subject must be at least 3 characters").max(140),
    phone: z
      .string()
      .trim()
      .max(24)
      .refine((v) => v === "" || /^[+\d\s()-]{5,24}$/.test(v), "Invalid phone number format")
      .optional()
      .default(""),
    message: z.string().trim().min(10, "Message must be at least 10 characters").max(2000),
    preferredMethod: z.enum(["email", "whatsapp", "phone"]).default("email"),
    dpdpConsent: z.literal(true, {
      errorMap: () => ({ message: "Explicit DPDP privacy consent is required before sending." }),
    }),
    website: z.string().max(120).optional().default(""),
    utmSource: z.string().trim().max(80).optional().default(""),
    utmMedium: z.string().trim().max(80).optional().default(""),
    utmCampaign: z.string().trim().max(80).optional().default(""),
  })
  .strict();
