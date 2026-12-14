import {
  CURATED_CERTIFICATES,
  CURATED_PROJECTS,
  CURATED_SKILLS,
} from "@/data/curated-v1-seed";
import { buildPortfolioSystemContext } from "./ai-context";
import { getChatbotResponse, type ChatbotResponse, type ChatbotRouteLink } from "./chatbot";

export interface ChatTurn {
  sender: "bot" | "user";
  text: string;
}

export interface AssistantResult extends ChatbotResponse {
  source: "gemini" | "local-fallback";
}

export interface JdMatchResult {
  fitSummary: string;
  matchScoreLabel: string;
  matchedSkills: string[];
  matchedProjects: Array<{ title: string; relevance: string; route: string }>;
  matchedCerts: string[];
  closingPitch: string;
}

export interface ContactPolishResult {
  suggestedSubject: string;
  polishedMessage: string;
  source: "gemini" | "local-template";
}

export interface AdminProjectDraft {
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string;
  databaseSchema: string;
  flowDiagram: string;
  tags: string[];
  techStack: string[];
  features: string[];
}

export interface AdminReplyDraft {
  subject: string;
  replyDraft: string;
}

export const DEFAULT_AI_GATEWAY_URL =
  "https://ezhil-tech-ai-gateway.ezhil-tech.workers.dev";

export function getAiGatewayUrl(): string {
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host === "127.0.0.1" || host === "localhost") {
      try {
        const override = window.localStorage.getItem("ezhil_ai_gateway_override");
        if (override === "off") return "";
        if (override && /^https?:\/\/(127\.0\.0\.1|localhost):\d+$/.test(override)) {
          return override.replace(/\/+$/, "");
        }
      } catch {
        // ignore storage errors
      }
    }
  }
  const configured = (process.env.NEXT_PUBLIC_AI_GATEWAY_URL || DEFAULT_AI_GATEWAY_URL).trim();
  if (!configured || configured === "off" || configured === "disabled") return "";
  return configured.replace(/\/+$/, "");
}

export function isAiGatewayConfigured(): boolean {
  return Boolean(getAiGatewayUrl());
}

const ROUTE_LABELS: Record<string, string> = {
  "/": "Go to Home",
  "/about": "View About & Journey",
  "/projects": "Browse All Projects",
  "/skills": "Explore Skills Matrix",
  "/certifications": "View Verified Certificates",
  "/education": "View Education Profile",
  "/gallery": "View Visual Gallery",
  "/blog": "Read Technical Articles",
  "/resume": "Open Resume & PDF",
  "/contact": "Contact Ezhilarasan",
};

export function sanitizeInternalRouteLink(rawRoute?: string): ChatbotRouteLink | undefined {
  if (!rawRoute || typeof rawRoute !== "string") return undefined;
  const clean = rawRoute.trim();
  if (!clean.startsWith("/") || clean.startsWith("//")) return undefined;

  if (ROUTE_LABELS[clean]) {
    return { label: ROUTE_LABELS[clean], href: clean };
  }
  const projMatch = CURATED_PROJECTS.find((p) => `/projects/${p.id}` === clean);
  if (projMatch) {
    return { label: `Open ${projMatch.title.split(":")[0].trim()}`, href: clean };
  }
  return undefined;
}

async function postGatewayJson<T>(
  path: string,
  payload: Record<string, unknown>,
  opts?: { timeoutMs?: number; idToken?: string }
): Promise<T> {
  const baseUrl = getAiGatewayUrl();
  if (!baseUrl) throw new Error("AI gateway URL is not configured.");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), opts?.timeoutMs ?? 15000);

  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (opts?.idToken) {
      headers.Authorization = `Bearer ${opts.idToken}`;
    }

    const res = await fetch(`${baseUrl}${path}`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`Gateway HTTP ${res.status}`);
    }
    const json = (await res.json()) as { ok?: boolean; data?: T; error?: string };
    if (!json.ok || !json.data) {
      throw new Error(json.error || "Invalid gateway response");
    }
    return json.data;
  } finally {
    clearTimeout(timeout);
  }
}

export async function askPortfolioAssistant(params: {
  query: string;
  history?: ChatTurn[];
  projectFocus?: string;
}): Promise<AssistantResult> {
  const cleanQuery = params.query.trim().slice(0, 600);
  if (!cleanQuery) {
    return { ...getChatbotResponse(""), source: "local-fallback" };
  }

  if (isAiGatewayConfigured()) {
    try {
      const data = await postGatewayJson<{
        reply: string;
        suggestedPrompts?: string[];
        actionRoute?: string;
      }>("/v1/chat", {
        query: cleanQuery,
        history: params.history?.slice(-6) || [],
        projectFocus: params.projectFocus?.slice(0, 1500),
        portfolioContext: buildPortfolioSystemContext(),
      });

      return {
        message: data.reply,
        suggestedPrompts:
          data.suggestedPrompts?.slice(0, 3) || ["Top projects?", "Technical skills", "Contact Info"],
        routeLink: sanitizeInternalRouteLink(data.actionRoute),
        source: "gemini",
      };
    } catch {
      // Seamless fallback to deterministic portfolio knowledge base
    }
  }

  return {
    ...getChatbotResponse(cleanQuery),
    source: "local-fallback",
  };
}

function buildLocalJdMatch(jd: string): JdMatchResult {
  const tokens = jd.toLowerCase();
  const matchedSkills = CURATED_SKILLS.filter((s) =>
    s.name
      .toLowerCase()
      .split(/[\s/&(),+.-]+/)
      .filter((w) => w.length >= 2)
      .some((w) => tokens.includes(w))
  )
    .map((s) => s.name)
    .slice(0, 8);

  const rankedProjects = CURATED_PROJECTS.map((p) => {
    const haystack = `${p.title} ${p.description} ${p.techStack.join(" ")} ${p.category}`.toLowerCase();
    let score = 0;
    for (const kw of ["react", "next", "typescript", "firebase", "firestore", "postgresql", "sql", "node", "python", "ai", "gemini", "graphql", "shopify", "tailwind", "three"]) {
      if (tokens.includes(kw) && haystack.includes(kw)) score += 1;
    }
    return { p, score };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ p }) => ({
      title: p.title,
      relevance: `${p.category} (${p.techStack.slice(0, 4).join(", ")})`,
      route: `/projects/${p.id}`,
    }));

  const matchedCerts = CURATED_CERTIFICATES.filter((c) => {
    const t = `${c.title} ${c.issuer}`.toLowerCase();
    return (
      (tokens.includes("python") && t.includes("python")) ||
      (tokens.includes("java") && t.includes("java")) ||
      (tokens.includes("sql") && t.includes("sql")) ||
      (tokens.includes("aws") && t.includes("aws")) ||
      (tokens.includes("cloud") && t.includes("cloud")) ||
      t.includes("internship")
    );
  })
    .map((c) => c.title)
    .slice(0, 4);

  return {
    fitSummary:
      matchedSkills.length > 0
        ? `Strong verified alignment across ${matchedSkills.slice(0, 4).join(", ")}, backed by production Firebase/Next.js commercial launches and PostgreSQL internship systems.`
        : "Solid engineering fit across Next.js 16, React 19, TypeScript, Cloud Firestore, PostgreSQL, Java, Python AI/ML, and automated QA.",
    matchScoreLabel: matchedSkills.length >= 4 ? "High Engineering Fit" : "Strong Full-Stack Fit",
    matchedSkills:
      matchedSkills.length > 0
        ? matchedSkills
        : ["Next.js 16 & React 19", "TypeScript & JavaScript", "Cloud Firestore & Security Rules", "PostgreSQL & Java"],
    matchedProjects: rankedProjects,
    matchedCerts:
      matchedCerts.length > 0
        ? matchedCerts
        : [
            "AI_ML using Python (NCrF Level 4.5, 92%)",
            "Programming In Java (Elite Silver, 83%)",
            "Full Stack Development Internship Certificate",
          ],
    closingPitch:
      "B.E. CSE '28 undergraduate (7.57 CGPA) with live client storefronts, 1st Prize RIT Project Expo 2026 (Medflix), and AJ Solutions internship deployment experience.",
  };
}

export async function matchResumeToJd(jobDescription: string): Promise<{
  source: "gemini" | "local-matcher";
  result: JdMatchResult;
}> {
  const cleanJd = jobDescription.trim().slice(0, 2800);
  if (isAiGatewayConfigured()) {
    try {
      const result = await postGatewayJson<JdMatchResult>(
        "/v1/match-jd",
        {
          jobDescription: cleanJd,
          portfolioContext: buildPortfolioSystemContext(),
        },
        { timeoutMs: 12000 }
      );
      return { source: "gemini", result };
    } catch {
      // fall through cleanly
    }
  }
  return { source: "local-matcher", result: buildLocalJdMatch(cleanJd) };
}

export async function polishContactNotes(notes: string): Promise<ContactPolishResult> {
  const clean = notes.trim().slice(0, 1000);
  if (isAiGatewayConfigured()) {
    try {
      const data = await postGatewayJson<{ suggestedSubject: string; polishedMessage: string }>(
        "/v1/polish-contact",
        { notes: clean },
        { timeoutMs: 9000 }
      );
      return { ...data, source: "gemini" };
    } catch {
      // fallback below
    }
  }

  return {
    suggestedSubject: "Project Collaboration / Engineering Inquiry via ezhil.tech",
    polishedMessage: `Hi Ezhilarasan,\n\nI would like to discuss the following scope:\n${clean}\n\nPlease share your availability and next steps.\n\nBest regards,`,
    source: "local-template",
  };
}

export async function runAdminCopilot<T>(params: {
  mode: "project-draft" | "reply-draft";
  promptInput: string;
  idToken: string;
}): Promise<T> {
  if (!isAiGatewayConfigured()) {
    throw new Error(
      "AI Gateway URL is not configured yet. Deploy ai-gateway/ and set NEXT_PUBLIC_AI_GATEWAY_URL to use Gemini Admin Copilot."
    );
  }
  return postGatewayJson<T>(
    "/v1/admin-copilot",
    {
      mode: params.mode,
      promptInput: params.promptInput.trim().slice(0, 3000),
      portfolioContext: buildPortfolioSystemContext(),
    },
    { idToken: params.idToken, timeoutMs: 15000 }
  );
}
