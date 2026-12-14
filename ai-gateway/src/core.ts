/**
 * Zero-dependency Web Standard AI Gateway core for ezhil.tech.
 * Runs cleanly on Cloudflare Workers, Vercel Edge Functions, and Node 20+.
 */

export interface GatewayEnv {
  GEMINI_API_KEY?: string;
  FIREBASE_PROJECT_ID?: string;
  ALLOWED_ORIGINS?: string;
  GEMINI_FAST_MODEL?: string;
  GEMINI_REASONING_MODEL?: string;
}

const DEFAULT_PROJECT_ID = "ezhil-tech";
const DEFAULT_FAST_MODEL = "gemini-3.5-flash-lite";
const DEFAULT_REASONING_MODEL = "gemini-3.5-flash-lite";

const DEFAULT_ORIGINS = [
  "https://ezhil.tech",
  "https://www.ezhil.tech",
  "https://ezhil-tech.web.app",
  "https://ezhil-tech.firebaseapp.com",
  "https://ezhilpf.vercel.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
];

const ADMIN_ALLOWLIST = new Set([
  "rcbezhil18@gmail.com",
  "mu8754263278@gmail.com",
  "953624104043@ritrjpm.ac.in",
]);

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 20;
const rateBuckets = new Map<string, number[]>();

let jwkCache: { keys: JsonWebKey[]; expiresAt: number } | null = null;

function getAllowedOrigins(env: GatewayEnv): string[] {
  if (!env.ALLOWED_ORIGINS) return DEFAULT_ORIGINS;
  return env.ALLOWED_ORIGINS.split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function isOriginAllowed(origin: string | null, env: GatewayEnv): string | null {
  if (!origin) return null;
  if (/^http:\/\/127\.0\.0\.1:\d+$/.test(origin) || /^http:\/\/localhost:\d+$/.test(origin)) {
    return origin;
  }
  const allowed = getAllowedOrigins(env);
  return allowed.includes(origin) ? origin : null;
}

function corsHeaders(origin: string | null): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": origin || "https://ezhil.tech",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
    "Content-Type": "application/json; charset=utf-8",
  };
}

function jsonResponse(body: unknown, status: number, origin: string | null): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: corsHeaders(origin),
  });
}

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const prev = rateBuckets.get(clientKey) || [];
  const fresh = prev.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (fresh.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(clientKey, fresh);
    return false;
  }
  fresh.push(now);
  rateBuckets.set(clientKey, fresh);
  if (rateBuckets.size > 2000) {
    for (const [k, v] of rateBuckets.entries()) {
      if (v.every((t) => now - t >= RATE_WINDOW_MS)) rateBuckets.delete(k);
    }
  }
  return true;
}

function decodeBase64Url(segment: string): Uint8Array {
  const padded = segment.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (segment.length % 4)) % 4);
  const raw = atob(padded);
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) bytes[i] = raw.charCodeAt(i);
  return bytes;
}

async function fetchGoogleJwks(): Promise<Array<JsonWebKey & { kid?: string }>> {
  if (jwkCache && Date.now() < jwkCache.expiresAt) {
    return jwkCache.keys as Array<JsonWebKey & { kid?: string }>;
  }
  const res = await fetch(
    "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com"
  );
  if (!res.ok) throw new Error("Failed to fetch Google Firebase public keys.");
  const data = (await res.json()) as { keys?: JsonWebKey[] };
  const keys = data.keys || [];
  jwkCache = { keys, expiresAt: Date.now() + 60 * 60 * 1000 };
  return keys as Array<JsonWebKey & { kid?: string }>;
}

export async function verifyFirebaseAdminToken(
  authHeader: string | null,
  projectId: string
): Promise<{ email: string } | null> {
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
  const token = authHeader.slice(7).trim();
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  try {
    const header = JSON.parse(new TextDecoder().decode(decodeBase64Url(parts[0]))) as {
      alg?: string;
      kid?: string;
    };
    const payload = JSON.parse(new TextDecoder().decode(decodeBase64Url(parts[1]))) as {
      aud?: string;
      iss?: string;
      exp?: number;
      email?: string;
      email_verified?: boolean;
    };

    if (header.alg !== "RS256" || !header.kid) return null;
    if (payload.aud !== projectId) return null;
    if (payload.iss !== `https://securetoken.google.com/${projectId}`) return null;
    if (!payload.exp || payload.exp * 1000 <= Date.now()) return null;
    if (!payload.email_verified || !payload.email) return null;
    if (!ADMIN_ALLOWLIST.has(payload.email.toLowerCase())) return null;

    const jwks = await fetchGoogleJwks();
    const jwk = jwks.find((k) => k.kid === header.kid);
    if (!jwk) return null;

    const cryptoKey = await crypto.subtle.importKey(
      "jwk",
      jwk,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["verify"]
    );
    const data = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
    const sigBytes = decodeBase64Url(parts[2]);
    const sigBuffer = sigBytes.buffer.slice(
      sigBytes.byteOffset,
      sigBytes.byteOffset + sigBytes.byteLength
    ) as ArrayBuffer;
    const valid = await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5",
      cryptoKey,
      sigBuffer,
      data
    );
    return valid ? { email: payload.email.toLowerCase() } : null;
  } catch {
    return null;
  }
}

interface InteractionStep {
  type?: string;
  content?: Array<{ type?: string; text?: string }>;
}

interface InteractionResponse {
  id?: string;
  status?: string;
  steps?: InteractionStep[];
}

function extractModelText(data: InteractionResponse): string {
  const steps = data.steps || [];
  for (let i = steps.length - 1; i >= 0; i -= 1) {
    if (steps[i]?.type === "model_output") {
      const texts = (steps[i].content || [])
        .filter((c) => typeof c?.text === "string")
        .map((c) => c.text as string);
      if (texts.length > 0) return texts.join("").trim();
    }
  }
  return "";
}

async function callGeminiStructured<T>(
  apiKey: string,
  opts: {
    model: string;
    systemInstruction: string;
    input: string;
    schema: Record<string, unknown>;
    maxOutputTokens: number;
    thinkingLevel?: "minimal" | "low" | "medium";
  }
): Promise<T> {
  const payload = JSON.stringify({
    model: opts.model,
    system_instruction: opts.systemInstruction,
    input: opts.input,
    store: false,
    generation_config: {
      temperature: 0.35,
      max_output_tokens: opts.maxOutputTokens,
      thinking_level: opts.thinkingLevel || "minimal",
    },
    response_format: {
      type: "text",
      mime_type: "application/json",
      schema: opts.schema,
    },
  });

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const res = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
        "Api-Revision": "2026-05-20",
      },
      body: payload,
    });

    if ((res.status === 429 || res.status === 503) && attempt === 0) {
      await new Promise((r) => setTimeout(r, 900));
      continue;
    }

    if (!res.ok) {
      const errSnippet = await res.text().catch(() => "");
      console.error(
        JSON.stringify({
          level: "error",
          event: "gemini_upstream_error",
          status: res.status,
          snippet: errSnippet.slice(0, 200),
        })
      );
      throw new Error(`Upstream Gemini status ${res.status}`);
    }

    const data = (await res.json()) as InteractionResponse;
    const rawText = extractModelText(data);
    if (!rawText) {
      console.error(
        JSON.stringify({
          level: "error",
          event: "gemini_empty_output",
          steps: (data.steps || []).map((s) => s?.type),
        })
      );
      throw new Error("Empty model response");
    }
    return JSON.parse(rawText) as T;
  }

  throw new Error("Upstream Gemini retry exhausted");
}

const CHAT_SCHEMA = {
  type: "object",
  properties: {
    reply: { type: "string" },
    suggestedPrompts: { type: "array", items: { type: "string" } },
    actionRoute: { type: "string" },
  },
  required: ["reply", "suggestedPrompts"],
};

const JD_MATCH_SCHEMA = {
  type: "object",
  properties: {
    fitSummary: { type: "string" },
    matchScoreLabel: { type: "string" },
    matchedSkills: { type: "array", items: { type: "string" } },
    matchedProjects: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          relevance: { type: "string" },
          route: { type: "string" },
        },
        required: ["title", "relevance", "route"],
      },
    },
    matchedCerts: { type: "array", items: { type: "string" } },
    closingPitch: { type: "string" },
  },
  required: ["fitSummary", "matchScoreLabel", "matchedSkills", "matchedProjects", "matchedCerts", "closingPitch"],
};

const CONTACT_POLISH_SCHEMA = {
  type: "object",
  properties: {
    suggestedSubject: { type: "string" },
    polishedMessage: { type: "string" },
  },
  required: ["suggestedSubject", "polishedMessage"],
};

const ADMIN_PROJECT_SCHEMA = {
  type: "object",
  properties: {
    title: { type: "string" },
    category: { type: "string" },
    description: { type: "string" },
    problem: { type: "string" },
    solution: { type: "string" },
    architecture: { type: "string" },
    databaseSchema: { type: "string" },
    flowDiagram: { type: "string" },
    tags: { type: "array", items: { type: "string" } },
    techStack: { type: "array", items: { type: "string" } },
    features: { type: "array", items: { type: "string" } },
  },
  required: [
    "title",
    "category",
    "description",
    "problem",
    "solution",
    "architecture",
    "databaseSchema",
    "flowDiagram",
    "tags",
    "techStack",
    "features",
  ],
};

const ADMIN_REPLY_SCHEMA = {
  type: "object",
  properties: {
    subject: { type: "string" },
    replyDraft: { type: "string" },
  },
  required: ["subject", "replyDraft"],
};

const trim = (s: unknown, max: number) =>
  typeof s === "string" ? s.trim().slice(0, max) : "";

export async function handleGatewayRequest(
  request: Request,
  env: GatewayEnv
): Promise<Response> {
  const url = new URL(request.url);
  const rawOrigin = request.headers.get("Origin");
  const allowedOrigin = isOriginAllowed(rawOrigin, env);

  if (request.method === "OPTIONS") {
    if (rawOrigin && !allowedOrigin) {
      return new Response(null, { status: 403 });
    }
    return new Response(null, { status: 204, headers: corsHeaders(allowedOrigin) });
  }

  if (url.pathname === "/health" && request.method === "GET") {
    return jsonResponse(
      { ok: true, service: "ezhil-tech-ai-gateway", configured: Boolean(env.GEMINI_API_KEY) },
      200,
      allowedOrigin
    );
  }

  if (rawOrigin && !allowedOrigin) {
    return jsonResponse({ error: "Origin not permitted." }, 403, null);
  }

  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405, allowedOrigin);
  }

  if (!env.GEMINI_API_KEY) {
    return jsonResponse({ error: "Gateway API key not configured." }, 503, allowedOrigin);
  }

  const contentLength = Number(request.headers.get("Content-Length") || "0");
  if (contentLength > 65536) {
    return jsonResponse({ error: "Payload too large (max 64KB)." }, 413, allowedOrigin);
  }

  let body: Record<string, unknown>;
  try {
    const rawBody = await request.text();
    if (rawBody.length > 65536) {
      return jsonResponse({ error: "Payload too large (max 64KB)." }, 413, allowedOrigin);
    }
    body = JSON.parse(rawBody) as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: "Invalid JSON payload." }, 400, allowedOrigin);
  }

  const route = url.pathname.replace(/^\/v1/, "") || "/";
  const fastModel = env.GEMINI_FAST_MODEL || DEFAULT_FAST_MODEL;
  const reasoningModel = env.GEMINI_REASONING_MODEL || DEFAULT_REASONING_MODEL;
  const projectId = env.FIREBASE_PROJECT_ID || DEFAULT_PROJECT_ID;

  // Admin copilot requires verified Firebase Auth allowlisted ID token
  if (route === "/admin-copilot") {
    const admin = await verifyFirebaseAdminToken(request.headers.get("Authorization"), projectId);
    if (!admin) {
      return jsonResponse({ error: "Unauthorized: Verified Admin Firebase ID token required." }, 401, allowedOrigin);
    }

    const mode = trim(body.mode, 32);
    const promptInput = trim(body.promptInput, 3000);
    const portfolioContext = trim(body.portfolioContext, 8000);
    if (!promptInput) {
      return jsonResponse({ error: "Missing promptInput." }, 400, allowedOrigin);
    }

    try {
      if (mode === "project-draft") {
        const result = await callGeminiStructured(env.GEMINI_API_KEY, {
          model: reasoningModel,
          systemInstruction:
            "You are Ezhilarasan M's engineering documentation assistant on ezhil.tech. Draft accurate, concise technical case-study fields solely from the provided notes without inventing fake metrics or clients.",
          input: `PORTFOLIO STYLE CONTEXT:\n${portfolioContext}\n\nRAW PROJECT NOTES:\n${promptInput}`,
          schema: ADMIN_PROJECT_SCHEMA,
          maxOutputTokens: 900,
          thinkingLevel: "low",
        });
        return jsonResponse({ ok: true, data: result, admin: admin.email }, 200, allowedOrigin);
      }

      if (mode === "reply-draft") {
        const result = await callGeminiStructured(env.GEMINI_API_KEY, {
          model: reasoningModel,
          systemInstruction:
            "Draft a polite, concise, engineering-first response email/WhatsApp reply from Ezhilarasan M (ezhil.tech, B.E. CSE '28, Tamil Nadu) using only factual context provided.",
          input: `PORTFOLIO FACTS:\n${portfolioContext}\n\nINCOMING ENQUIRY:\n${promptInput}`,
          schema: ADMIN_REPLY_SCHEMA,
          maxOutputTokens: 500,
          thinkingLevel: "minimal",
        });
        return jsonResponse({ ok: true, data: result, admin: admin.email }, 200, allowedOrigin);
      }

      return jsonResponse({ error: "Unsupported admin copilot mode." }, 400, allowedOrigin);
    } catch {
      return jsonResponse({ error: "Gemini admin generation unavailable." }, 502, allowedOrigin);
    }
  }

  // Public rate limit
  const clientIp =
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ||
    "local";
  if (!checkRateLimit(clientIp)) {
    return jsonResponse({ error: "Rate limit exceeded. Please try again shortly." }, 429, allowedOrigin);
  }

  const portfolioContext = trim(body.portfolioContext, 10000);

  if (route === "/chat" || route === "/") {
    const query = trim(body.query, 600);
    if (!query) {
      return jsonResponse({ error: "Query must be between 1 and 600 characters." }, 400, allowedOrigin);
    }

    const history = Array.isArray(body.history)
      ? body.history
          .slice(-6)
          .map((h) => {
            const item = h as { sender?: string; text?: string };
            return `${item.sender === "user" ? "Visitor" : "Assistant"}: ${trim(item.text, 350)}`;
          })
          .join("\n")
      : "";

    const focusNote = trim(body.projectFocus, 1500);
    const inputBlock = [
      history ? `RECENT CONVERSATION:\n${history}` : "",
      focusNote ? `ACTIVE PROJECT FOCUS:\n${focusNote}` : "",
      `VISITOR QUESTION:\n${query}`,
    ]
      .filter(Boolean)
      .join("\n\n");

    try {
      const result = await callGeminiStructured<{
        reply: string;
        suggestedPrompts: string[];
        actionRoute?: string;
      }>(env.GEMINI_API_KEY, {
        model: fastModel,
        systemInstruction: `You are Ezhil's AI assistant on ezhil.tech representing Ezhilarasan M (B.E. CSE 2024-2028 graduate-track at Ramco Institute of Technology, Full-Stack & Applied AI Developer in Tamil Nadu, India).
Rules:
1. Answer STRICTLY using ONLY verified portfolio facts below. Never invent unverified metrics, awards, or roles.
2. Keep replies crisp (2-5 concise sentences or tight bullets). Mention exact verified metrics/stacks when relevant.
3. Provide 2-3 short next-step suggestedPrompts (<= 32 chars each).
4. Set actionRoute to the single most helpful portfolio route when appropriate (/projects, /projects/medflix, /projects/alamaari-interiors, /projects/signify, /skills, /certifications, /education, /resume, /contact) or leave empty.

VERIFIED PORTFOLIO FACTS:
${portfolioContext}`,
        input: inputBlock,
        schema: CHAT_SCHEMA,
        maxOutputTokens: 900,
        thinkingLevel: "minimal",
      });

      return jsonResponse({ ok: true, model: fastModel, data: result }, 200, allowedOrigin);
      } catch (err) {
      console.error(
        JSON.stringify({
          level: "error",
          event: "chat_failed",
          message: err instanceof Error ? err.message : String(err),
        })
      );
      return jsonResponse({ error: "Gemini response unavailable." }, 502, allowedOrigin);
    }
  }

  if (route === "/match-jd") {
    const jobDescription = trim(body.jobDescription, 2800);
    if (jobDescription.length < 15) {
      return jsonResponse({ error: "Please paste a meaningful job description (>= 15 chars)." }, 400, allowedOrigin);
    }

    try {
      const result = await callGeminiStructured(env.GEMINI_API_KEY, {
        model: fastModel,
        systemInstruction: `You analyze role fit strictly from Ezhilarasan M's verified portfolio evidence below. Never fabricate skills, degrees, or years of experience. Use exact project routes like /projects/alamaari-interiors, /projects/medflix, /projects/signify, /projects/annapoorna-mithai, /projects/faces-analytics, /projects/examseat-internship, /projects/crackers-falls.

VERIFIED PORTFOLIO FACTS:
${portfolioContext}`,
        input: `Compare Ezhilarasan M's verified background against this role:\n\n${jobDescription}`,
        schema: JD_MATCH_SCHEMA,
        maxOutputTokens: 1100,
        thinkingLevel: "minimal",
      });
      return jsonResponse({ ok: true, model: fastModel, data: result }, 200, allowedOrigin);
    } catch (err) {
      console.error(
        JSON.stringify({
          level: "error",
          event: "jd_match_failed",
          message: err instanceof Error ? err.message : String(err),
        })
      );
      return jsonResponse({ error: "JD analysis temporarily unavailable." }, 502, allowedOrigin);
    }
  }

  if (route === "/polish-contact") {
    const rawNotes = trim(body.notes, 1000);
    if (rawNotes.length < 5) {
      return jsonResponse({ error: "Write a few brief notes first." }, 400, allowedOrigin);
    }

    try {
      const result = await callGeminiStructured(env.GEMINI_API_KEY, {
        model: fastModel,
        systemInstruction:
          "Rewrite a visitor's rough inquiry notes into a clear, respectful, structured project/hiring inquiry addressed to Ezhilarasan M on ezhil.tech. Preserve all factual intent without inventing budgets or deadlines unless implied cleanly as questions.",
        input: rawNotes,
        schema: CONTACT_POLISH_SCHEMA,
        maxOutputTokens: 650,
        thinkingLevel: "minimal",
      });
      return jsonResponse({ ok: true, model: fastModel, data: result }, 200, allowedOrigin);
    } catch (err) {
      console.error(
        JSON.stringify({
          level: "error",
          event: "polish_contact_failed",
          message: err instanceof Error ? err.message : String(err),
        })
      );
      return jsonResponse({ error: "Brief polishing unavailable." }, 502, allowedOrigin);
    }
  }

  return jsonResponse({ error: "Unknown gateway endpoint." }, 404, allowedOrigin);
}
