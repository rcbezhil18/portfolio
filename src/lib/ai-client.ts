import {
  CURATED_CERTIFICATES,
  CURATED_PROJECTS,
  CURATED_SKILLS,
} from "@/data/curated-v1-seed";
import { visualOf } from "@/data/project-visuals";
import { splitName } from "@/data/skill-proof";
import { buildPortfolioSystemContext } from "./ai-context";
import { cardFor, getChatbotResponse, type ChatbotResponse, type ChatbotRouteLink } from "./chatbot";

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
  "/": "Go to the home page",
  "/about": "About Ezhilarasan",
  "/projects": "See all projects",
  "/design": "See the designs",
  "/skills": "See the skills page",
  "/certifications": "See the certificates",
  "/education": "See his education",
  "/gallery": "Open the gallery",
  "/resume": "Open the resume",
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
    return { label: `Open ${visualOf(projMatch).name}`, href: clean };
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

      const routeLink = sanitizeInternalRouteLink(data.actionRoute);
      return {
        ...cardFor(cleanQuery, routeLink?.href),
        message: data.reply,
        suggestedPrompts:
          data.suggestedPrompts?.slice(0, 3) || ["Show me his projects", "What can he do?", "How do I contact him?"],
        routeLink,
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

/** Words in a skill's name that say nothing about the skill itself. */
const PLAIN_WORDS = new Set(["and", "api", "apis", "rest", "css", "auth", "hosting", "security", "webdriver", "start"]);

const mentions = (text: string, word: string) =>
  new RegExp(`(^|[^a-z0-9])${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^a-z0-9])`).test(text);

/** Compares a job description with the site's own records. It says so when little matches. */
function buildLocalJdMatch(jd: string): JdMatchResult {
  const text = jd.toLowerCase();
  const matchedSkills = CURATED_SKILLS.map((s) => splitName(s.name).name)
    .filter((name) =>
      name
        .toLowerCase()
        .split(/[\s&,]+/)
        .filter((w) => w.length > 1 && !/^\d+$/.test(w) && !PLAIN_WORDS.has(w))
        .some((w) => mentions(text, w) || mentions(text, w.replace(".js", "")))
    )
    .slice(0, 8);

  const matchedProjects = CURATED_PROJECTS.map((p) => ({
    p,
    score: p.techStack.filter((t) => mentions(text, t.toLowerCase().replace(/ \d+$/, ""))).length,
  }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ p }) => ({
      title: visualOf(p).name,
      relevance: `${visualOf(p).line}. Built with ${p.techStack.slice(0, 4).join(", ")}.`,
      route: `/projects/${p.id}`,
    }));

  const matchedCerts = CURATED_CERTIFICATES.filter((c) =>
    ["python", "java", "sql", "aws", "cloud", "mongodb", "security"].some(
      (w) => mentions(text, w) && mentions(c.title.toLowerCase(), w)
    )
  )
    .map((c) => `${c.title}, ${c.issuer}`)
    .slice(0, 4);

  const n = matchedSkills.length;
  return {
    matchScoreLabel: n >= 4 ? "A good match" : n > 0 ? "A partial match" : "Few direct matches",
    fitSummary:
      n > 0
        ? `This description mentions ${n} of the skills listed on this site: ${matchedSkills.join(", ")}. These projects are the closest to it.`
        : "This description does not mention the skills listed on this site. These projects show what Ezhilarasan does, or you can ask him directly.",
    matchedSkills,
    matchedProjects,
    matchedCerts,
    closingPitch: "Third-year Computer Science student with five live websites for businesses, an internship at AJ Solutions and first prize at the RIT Project Expo 2026.",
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
    suggestedSubject: "Enquiry from ezhil.tech",
    polishedMessage: `Hi Ezhilarasan,\n\nI would like to talk to you about this:\n${clean}\n\nPlease let me know when you are free.\n\nThank you,`,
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
