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

export const BioSchema = z
  .object({
    id: z.string().trim().min(1).max(80).default("main"),
    name: z.string().trim().min(2).max(100).optional(),
    objective: z.string().trim().min(10).max(2000),
    biography: z.string().trim().min(10).max(4000),
    gpaValue: z.string().trim().min(1).max(20),
  })
  .strict();

export const ProjectSchema = z
  .object({
    id: z.string().trim().min(2).max(80).regex(slugRegex, "Slug must be lowercase kebab-case"),
    title: z.string().trim().min(2).max(160),
    category: z.string().trim().min(2).max(80),
    tags: z.array(z.string().trim().min(1).max(40)).min(1).max(15),
    image: urlOrPathSchema,
    gallery: z.array(urlOrPathSchema).max(12),
    videoUrl: urlOrPathSchema.optional(),
    description: z.string().trim().min(10).max(2500),
    problem: z.string().trim().min(5).max(1500),
    solution: z.string().trim().min(5).max(1500),
    architecture: z.string().trim().min(5).max(1500),
    features: z.array(z.string().trim().min(1).max(240)).max(20),
    techStack: z.array(z.string().trim().min(1).max(60)).min(1).max(20),
    challenges: z.string().trim().max(1500),
    learningOutcomes: z.array(z.string().trim().min(1).max(240)).max(15),
    githubUrl: urlOrPathSchema,
    liveUrl: urlOrPathSchema,
    futureScope: z.string().trim().max(1500),
    databaseSchema: z.string().trim().max(1500).optional(),
    flowDiagram: z.string().trim().max(1000).optional(),
    timeline: z.string().trim().min(2).max(80),
    sortOrder: z.number().int().min(0).max(9999).optional(),
  })
  .strict();

export const SkillSchema = z
  .object({
    id: z.string().trim().min(2).max(80).regex(slugRegex, "Slug must be lowercase kebab-case"),
    name: z.string().trim().min(1).max(100),
    level: z.number().int().min(1).max(100),
    status: z.string().trim().min(1).max(60),
    years: z.string().trim().min(1).max(40),
    category: z.string().trim().min(2).max(80),
    sortOrder: z.number().int().min(0).max(9999).optional(),
  })
  .strict();

export const EducationSchema = z
  .object({
    id: z.string().trim().min(2).max(80).regex(slugRegex, "Slug must be lowercase kebab-case"),
    degree: z.string().trim().min(2).max(180),
    institution: z.string().trim().min(2).max(180),
    location: z.string().trim().min(2).max(120),
    duration: z.string().trim().min(2).max(80),
    score: z.string().trim().min(1).max(40),
    scoreLabel: z.string().trim().min(1).max(60),
    coursework: z.string().trim().max(800),
    achievements: z.string().trim().max(800),
    sortOrder: z.number().int().min(0).max(9999).optional(),
  })
  .strict();

export const CertificateSchema = z
  .object({
    id: z.string().trim().min(2).max(80).regex(slugRegex, "Slug must be lowercase kebab-case"),
    title: z.string().trim().min(2).max(180),
    issuer: z.string().trim().min(2).max(120),
    date: z.string().trim().min(2).max(60),
    credentialId: z.string().trim().min(1).max(120),
    downloadUrl: urlOrPathSchema,
    previewUrl: urlOrPathSchema,
    verifyUrl: urlOrPathSchema.optional(),
    scoreOrLevel: z.string().trim().max(80).optional(),
    sortOrder: z.number().int().min(0).max(9999).optional(),
  })
  .strict();

export const GallerySchema = z
  .object({
    id: z.string().trim().min(2).max(80).regex(slugRegex, "Slug must be lowercase kebab-case"),
    title: z.string().trim().min(2).max(160),
    category: z.enum(["project", "certificate", "achievement"]),
    imageUrl: urlOrPathSchema,
    sortOrder: z.number().int().min(0).max(9999).optional(),
  })
  .strict();

export const BlogSchema = z
  .object({
    slug: z.string().trim().min(2).max(120).regex(slugRegex, "Slug must be lowercase kebab-case"),
    title: z.string().trim().min(2).max(200),
    excerpt: z.string().trim().min(10).max(800),
    content: z.string().trim().min(20).max(20000),
    category: z.string().trim().min(2).max(80),
    date: z.string().trim().min(2).max(60),
    readTime: z.string().trim().min(2).max(40),
    tags: z.array(z.string().trim().min(1).max(40)).min(1).max(12),
  })
  .strict();

export const ContactPayloadSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
    email: z.string().trim().email("Please enter a valid email address").max(160),
    subject: z.string().trim().min(2, "Subject must be at least 2 characters").max(140),
    phone: z
      .string()
      .trim()
      .max(24)
      .refine((v) => v === "" || /^[+\d\s()-]{5,24}$/.test(v), "Invalid phone number format")
      .optional()
      .default(""),
    message: z.string().trim().min(5, "Message must be at least 5 characters").max(2000),
    method: z.enum(["email", "whatsapp", "phone"]).default("email"),
    dpdpConsent: z.literal(true, {
      errorMap: () => ({
        message: "Please confirm Privacy Policy & India DPDP Act consent before submitting.",
      }),
    }),
    utmSource: z.string().trim().max(80).optional().default(""),
    utmMedium: z.string().trim().max(80).optional().default(""),
    utmCampaign: z.string().trim().max(80).optional().default(""),
    utmTerm: z.string().trim().max(80).optional().default(""),
    utmContent: z.string().trim().max(80).optional().default(""),
  })
  .strict();

export const AiChatRequestSchema = z
  .object({
    query: z.string().trim().min(1, "Question cannot be empty").max(600),
    projectFocus: z.string().trim().max(1500).optional(),
  })
  .strict();

export const AiJdMatchRequestSchema = z
  .object({
    jobDescription: z
      .string()
      .trim()
      .min(15, "Paste at least 15 characters from a job description")
      .max(2800),
  })
  .strict();

export const AiContactPolishSchema = z
  .object({
    notes: z.string().trim().min(5, "Enter at least a short note first").max(1000),
  })
  .strict();

