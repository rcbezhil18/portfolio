import { PROJECTS_SEED } from "@/data/portfolio-seed";
import type {
  CertificationItem,
  ProjectItem,
  SkillItem,
} from "@/types/portfolio";

export interface ExpertisePillar {
  index: string;
  title: string;
  summary: string;
  iconKey: "code" | "database" | "sparkle";
}

export const HOME_EXPERTISE_PILLARS: ExpertisePillar[] = [
  {
    index: "01",
    title: "Web Platforms & Storefronts",
    summary:
      "Fast, responsive Next.js and React web applications with clean architecture, thoughtful typography, and dependable production polish.",
    iconKey: "code",
  },
  {
    index: "02",
    title: "Backend & Cloud Databases",
    summary:
      "Structured APIs, relational PostgreSQL schemas, Cloud Firestore security rules, and resilient authentication workflows.",
    iconKey: "database",
  },
  {
    index: "03",
    title: "Applied AI Systems",
    summary:
      "Practical LLM document pipelines and real-time client-side computer vision thoughtfully integrated into real products.",
    iconKey: "sparkle",
  },
];

const SEED_PROJECT_IDS = new Set(PROJECTS_SEED.map((p) => p.id));

/**
 * Resolves static-export routes for seeded slugs (/projects/[id]) vs
 * query-string routes for newly added Firestore CMS projects (/projects/view?id=...).
 */
export function getProjectHref(projectId: string): string {
  if (SEED_PROJECT_IDS.has(projectId)) {
    return `/projects/${projectId}`;
  }
  return `/projects/view?id=${encodeURIComponent(projectId)}`;
}

/** Strictly evaluated top 7 homepage showcase projects. */
export const FEATURED_PROJECT_ORDER = [
  "alamaari-interiors",
  "medflix",
  "signify",
  "annapoorna-mithai",
  "faces-analytics",
  "examseat-internship",
  "crackers-falls",
] as const;

export function getCuratedHomepageProjects(projects: ProjectItem[]): ProjectItem[] {
  const byId = new Map(projects.map((p) => [p.id, p]));
  const picked: ProjectItem[] = [];

  for (const id of FEATURED_PROJECT_ORDER) {
    const match = byId.get(id);
    if (match) picked.push(match);
  }

  if (picked.length < 7) {
    const pickedIds = new Set(picked.map((p) => p.id));
    const extras = projects
      .filter((p) => !pickedIds.has(p.id) && p.featured)
      .concat(projects.filter((p) => !pickedIds.has(p.id) && !p.featured));
    for (const p of extras) {
      if (picked.length >= 7) break;
      picked.push(p);
    }
  }

  return picked.slice(0, 7);
}

/** Strongest 6 highlighted certifications with recognized authority & scans. */
export const FEATURED_CERT_ORDER = [
  "cert-03-swayam-aiml",
  "cert-02-nptel-java",
  "cert-01-nptel-dsa-java",
  "cert-11-hackerrank-sql",
  "cert-06-aws-genai",
  "cert-04-coursera-cloud",
] as const;

export function getCuratedHomepageCertifications(
  certifications: CertificationItem[]
): CertificationItem[] {
  const byId = new Map(certifications.map((c) => [c.id, c]));
  const picked: CertificationItem[] = [];

  for (const id of FEATURED_CERT_ORDER) {
    const match = byId.get(id);
    if (match) picked.push(match);
  }

  if (picked.length < 6) {
    const pickedIds = new Set(picked.map((c) => c.id));
    for (const cert of certifications) {
      if (picked.length >= 6) break;
      if (!pickedIds.has(cert.id)) picked.push(cert);
    }
  }

  return picked.slice(0, 6);
}

export type CuratedSkillDomainId =
  | "languages"
  | "frontend"
  | "backend"
  | "databases"
  | "tools"
  | "ai-security";

export interface CuratedSkillEntry {
  name: string;
  context: string;
  projects: Array<{ id: string; title: string }>;
}

export interface CuratedSkillGroup {
  id: CuratedSkillDomainId;
  title: string;
  summary: string;
  items: CuratedSkillEntry[];
}

const DATABASE_FALLBACKS = ["Cloud Firestore", "MySQL"];
const TOOL_FALLBACKS = [
  "Git & GitHub Actions",
  "Firebase Hosting & Vercel",
  "Shopify Storefront API",
  "Playwright Browser QA",
];

/**
 * Classifies verified skills cleanly into 6 crisp categories without brittle
 * substring bugs (e.g. matching "ai" inside "Tailwind").
 */
function classifySkillDomain(skill: SkillItem): CuratedSkillDomainId {
  const name = skill.name.toLowerCase();

  if (
    /\b(sql|postgresql|postgres|mysql|mongodb|firestore|dbms|database|supabase)\b/.test(name) ||
    name.startsWith("firebase (")
  ) {
    return "databases";
  }

  if (skill.category === "languages") {
    return "languages";
  }

  if (
    /\b(git|docker|linux|selenium|playwright|postman|vercel|celonis)\b/.test(name) ||
    name.includes("three.js") ||
    name.includes("tanstack")
  ) {
    return "tools";
  }

  if (skill.category === "frontend-3d") {
    return "frontend";
  }

  if (skill.category === "backend-cloud") {
    return "backend";
  }

  if (skill.category === "applied-ai" || skill.category === "security-qa") {
    return "ai-security";
  }

  return "tools";
}

function findMatchingProjects(
  term: string,
  projects: ProjectItem[]
): Array<{ id: string; title: string }> {
  const tokens = term
    .toLowerCase()
    .split(/[/,&()\s+]+/)
    .filter((t) => t.length >= 2 && !["and", "api", "v4", "css3", "html5", "es2024"].includes(t));

  const matched: Array<{ id: string; title: string }> = [];
  for (const p of projects) {
    const haystack = `${p.title} ${p.subtitle} ${p.techStack.join(" ")} ${p.tags.join(" ")}`.toLowerCase();
    if (tokens.some((tok) => haystack.includes(tok))) {
      matched.push({ id: p.id, title: p.title });
    }
  }
  return matched.slice(0, 4);
}

/**
 * Organizes verified skills into the 6 requested engineering categories,
 * grounded solely in actual project deployments (no synthetic percentages).
 */
export function buildCuratedSkillGroups(
  skills: SkillItem[],
  projects: ProjectItem[]
): CuratedSkillGroup[] {
  const groups: Record<CuratedSkillDomainId, CuratedSkillGroup> = {
    languages: {
      id: "languages",
      title: "Programming Languages",
      summary: "Typed systems, OOP foundations, algorithmic problem solving, and query languages.",
      items: [],
    },
    frontend: {
      id: "frontend",
      title: "Frontend Development",
      summary: "Multi-viewport interfaces, server/static Next.js exports, responsive layouts, and motion.",
      items: [],
    },
    backend: {
      id: "backend",
      title: "Backend Development",
      summary: "REST & GraphQL APIs, schema validation, RBAC gates, billing engines, and cloud webhooks.",
      items: [],
    },
    databases: {
      id: "databases",
      title: "Databases",
      summary: "Relational schemas, atomic Firestore transactions, indexing, and security boundary rules.",
      items: [],
    },
    tools: {
      id: "tools",
      title: "Tools & Platforms",
      summary: "Version control, CI/static deployments, commerce APIs, automated browser QA, and hosting.",
      items: [],
    },
    "ai-security": {
      id: "ai-security",
      title: "Applied AI & Security",
      summary: "Client-side WASM vision pipelines, Gemini multimodal parsing, and defensive validation.",
      items: [],
    },
  };

  const addedKeywords = new Set<string>();

  for (const s of skills) {
    const domain = classifySkillDomain(s);
    const key = s.name.trim().toLowerCase();
    if (addedKeywords.has(key)) continue;
    addedKeywords.add(key);

    const matchedProjects = findMatchingProjects(s.name, projects);
    groups[domain].items.push({
      name: s.name,
      context:
        matchedProjects.length > 0
          ? `${s.years} · Applied in ${matchedProjects.length}+ build${matchedProjects.length > 1 ? "s" : ""}`
          : s.years,
      projects: matchedProjects,
    });
  }

  const allExistingText = Array.from(addedKeywords).join(" ");

  for (const dbName of DATABASE_FALLBACKS) {
    const baseToken = dbName.split(" ")[0].toLowerCase();
    if (!allExistingText.includes(baseToken)) {
      const matched = findMatchingProjects(dbName, projects);
      if (matched.length > 0) {
        groups.databases.items.push({
          name: dbName,
          context: `Shipped in ${matched.length} system${matched.length > 1 ? "s" : ""}`,
          projects: matched,
        });
      }
    }
  }

  for (const toolName of TOOL_FALLBACKS) {
    const baseToken = toolName.split(" ")[0].toLowerCase();
    if (!allExistingText.includes(baseToken)) {
      const matched = findMatchingProjects(toolName, projects);
      groups.tools.items.push({
        name: toolName,
        context:
          matched.length > 0
            ? `Verified in ${matched.length} build${matched.length > 1 ? "s" : ""}`
            : "Active engineering workflow",
        projects: matched,
      });
    }
  }

  return [
    groups.languages,
    groups.frontend,
    groups.backend,
    groups.databases,
    groups.tools,
    groups["ai-security"],
  ];
}
