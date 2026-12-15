/**
 * Zero-dependency Web Standard AI Gateway core for ezhil.tech.
 * Runs cleanly on Cloudflare Workers, Vercel Edge Functions, and Node 20+.
 */

export interface GatewayEnv {
  GEMINI_API_KEY?: string;
  FIREBASE_PROJECT_ID?: string;
  ALLOWED_ORIGINS?: string;
  ALLOW_LOCALHOST_CORS?: string;
  GEMINI_FAST_MODEL?: string;
  GEMINI_REASONING_MODEL?: string;
}

const DEFAULT_PROJECT_ID = "ezhil-tech";
const DEFAULT_FAST_MODEL = "gemini-3.5-flash-lite";
const DEFAULT_REASONING_MODEL = "gemini-3.5-flash-lite";
const UPSTREAM_TIMEOUT_MS = 8500;
const JWKS_TIMEOUT_MS = 4000;
const CIRCUIT_FAILURE_THRESHOLD = 5;
const CIRCUIT_COOLDOWN_MS = 30_000;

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
  "953624104043@ritrjpm.ac.in",
]);

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 20;
const rateBuckets = new Map<string, number[]>();

let jwkCache: { keys: JsonWebKey[]; expiresAt: number } | null = null;

type CircuitState = "CLOSED" | "OPEN" | "HALF_OPEN";
let circuitState: CircuitState = "CLOSED";
let consecutiveUpstreamFailures = 0;
let circuitOpenedAt = 0;

export function resetGatewayStateForTests(): void {
  rateBuckets.clear();
  jwkCache = null;
  circuitState = "CLOSED";
  consecutiveUpstreamFailures = 0;
  circuitOpenedAt = 0;
}

function getAllowedOrigins(env: GatewayEnv): string[] {
  if (!env.ALLOWED_ORIGINS) return DEFAULT_ORIGINS;
  return env.ALLOWED_ORIGINS.split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function isOriginAllowed(origin: string | null, env: GatewayEnv): string | null {
  if (!origin) return null;
  if (
    env.ALLOW_LOCALHOST_CORS === "true" &&
    (/^http:\/\/127\.0\.0\.1:\d+$/.test(origin) || /^http:\/\/localhost:\d+$/.test(origin))
  ) {
    return origin;
  }
  const allowed = getAllowedOrigins(env);
  return allowed.includes(origin) ? origin : null;
}

function corsHeaders(
  origin: string | null,
  requestId?: string,
  extra?: Record<string, string>
): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": origin || "https://ezhil.tech",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    ...(requestId ? { "X-Request-Id": requestId } : {}),
    ...(extra || {}),
  };
}

function jsonResponse(
  body: unknown,
  status: number,
  origin: string | null,
  requestId?: string,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: corsHeaders(origin, requestId, extraHeaders),
  });
}

function checkRateLimit(clientKey: string): {
  allowed: boolean;
  remaining: number;
  retryAfterSec: number;
} {
  const now = Date.now();
  const prev = rateBuckets.get(clientKey) || [];
  const fresh = prev.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (fresh.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(clientKey, fresh);
    const oldest = fresh[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    return { allowed: false, remaining: 0, retryAfterSec };
  }
  fresh.push(now);
  rateBuckets.set(clientKey, fresh);
  if (rateBuckets.size > 2000) {
    for (const [k, v] of rateBuckets.entries()) {
      if (v.every((t) => now - t >= RATE_WINDOW_MS)) rateBuckets.delete(k);
    }
  }
  return {
    allowed: true,
    remaining: Math.max(0, RATE_MAX_REQUESTS - fresh.length),
    retryAfterSec: 0,
  };
}

function decodeBase64Url(segment: string): Uint8Array {
  const padded = segment.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (segment.length % 4)) % 4);
  const raw = atob(padded);
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) bytes[i] = raw.charCodeAt(i);
  return bytes;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchGoogleJwks(): Promise<Array<JsonWebKey & { kid?: string }>> {
  if (jwkCache && Date.now() < jwkCache.expiresAt) {
    return jwkCache.keys as Array<JsonWebKey & { kid?: string }>;
  }
  const res = await fetchWithTimeout(
    "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com",
    { method: "GET" },
    JWKS_TIMEOUT_MS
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
      admin?: boolean;
    };

    if (header.alg !== "RS256" || !header.kid) return null;
    if (payload.aud !== projectId) return null;
    if (payload.iss !== `https://securetoken.google.com/${projectId}`) return null;
    if (!payload.exp || payload.exp * 1000 <= Date.now()) return null;

    const isClaimAdmin = payload.admin === true;
    const isAllowlistedEmail =
      Boolean(payload.email_verified) &&
      Boolean(payload.email) &&
      ADMIN_ALLOWLIST.has((payload.email || "").toLowerCase());
    if (!isClaimAdmin && !isAllowlistedEmail) return null;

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
    return valid ? { email: (payload.email || "admin").toLowerCase() } : null;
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

function assertCircuitReady(): void {
  if (circuitState === "OPEN") {
    if (Date.now() - circuitOpenedAt >= CIRCUIT_COOLDOWN_MS) {
      circuitState = "HALF_OPEN";
    } else {
      const err = new Error("Upstream circuit breaker open.");
      (err as Error & { code?: string }).code = "CIRCUIT_OPEN";
      throw err;
    }
  }
}

function recordUpstreamSuccess(): void {
  consecutiveUpstreamFailures = 0;
  circuitState = "CLOSED";
}

function recordUpstreamFailure(): void {
  consecutiveUpstreamFailures += 1;
  if (circuitState === "HALF_OPEN" || consecutiveUpstreamFailures >= CIRCUIT_FAILURE_THRESHOLD) {
    circuitState = "OPEN";
    circuitOpenedAt = Date.now();
  }
}

function computeFullJitterBackoffMs(attempt: number): number {
  const capMs = Math.min(2000, 350 * 2 ** attempt);
  return Math.max(50, Math.floor(Math.random() * capMs));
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
    requestId?: string;
  }
): Promise<T> {
  assertCircuitReady();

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

  const maxAttempts = 3;
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    let res: Response;
    try {
      res = await fetchWithTimeout(
        "https://generativelanguage.googleapis.com/v1beta/interactions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
            "Api-Revision": "2026-05-20",
          },
          body: payload,
        },
        UPSTREAM_TIMEOUT_MS
      );
    } catch (err) {
      if (attempt < maxAttempts - 1) {
        await new Promise((r) => setTimeout(r, computeFullJitterBackoffMs(attempt)));
        continue;
      }
      recordUpstreamFailure();
      throw err;
    }

    if ((res.status === 429 || res.status === 503) && attempt < maxAttempts - 1) {
      await new Promise((r) => setTimeout(r, computeFullJitterBackoffMs(attempt)));
      continue;
    }

    if (!res.ok) {
      const errSnippet = await res.text().catch(() => "");
      console.error(
        JSON.stringify({
          level: "error",
          event: "gemini_upstream_error",
          requestId: opts.requestId,
          status: res.status,
          snippet: errSnippet.slice(0, 200),
        })
      );
      if (res.status >= 500 || res.status === 429) {
        recordUpstreamFailure();
      }
      throw new Error(`Upstream Gemini status ${res.status}`);
    }

    const data = (await res.json()) as InteractionResponse;
    const rawText = extractModelText(data);
    if (!rawText) {
      console.error(
        JSON.stringify({
          level: "error",
          event: "gemini_empty_output",
          requestId: opts.requestId,
          steps: (data.steps || []).map((s) => s?.type),
        })
      );
      recordUpstreamFailure();
      throw new Error("Empty model response");
    }
    recordUpstreamSuccess();
    return JSON.parse(rawText) as T;
  }

  recordUpstreamFailure();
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

function handleUpstreamError(
  err: unknown,
  event: string,
  fallbackMessage: string,
  allowedOrigin: string | null,
  requestId: string
): Response {
  const isCircuitOpen = (err as { code?: string } | null)?.code === "CIRCUIT_OPEN";
  console.error(
    JSON.stringify({
      level: "error",
      event,
      requestId,
      circuitState,
      message: err instanceof Error ? err.message : String(err),
    })
  );
  if (isCircuitOpen) {
    return jsonResponse(
      { error: "AI gateway temporarily cooling down.", code: "CIRCUIT_OPEN", requestId },
      503,
      allowedOrigin,
      requestId,
      { "Retry-After": "30" }
    );
  }
  return jsonResponse({ error: fallbackMessage, requestId }, 502, allowedOrigin, requestId);
}

export async function handleGatewayRequest(
  request: Request,
  env: GatewayEnv
): Promise<Response> {
  const requestId =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `req-${Date.now()}`;
  const startedAt = Date.now();
  const url = new URL(request.url);
  const rawOrigin = request.headers.get("Origin");
  const allowedOrigin = isOriginAllowed(rawOrigin, env);

  if (request.method === "OPTIONS") {
    if (rawOrigin && !allowedOrigin) {
      return new Response(null, { status: 403, headers: { "X-Request-Id": requestId } });
    }
    return new Response(null, { status: 204, headers: corsHeaders(allowedOrigin, requestId) });
  }

  if ((url.pathname === "/health" || url.pathname === "/healthz") && request.method === "GET") {
    return jsonResponse(
      {
        ok: true,
        status: "alive",
        service: "ezhil-tech-ai-gateway",
        configured: Boolean(env.GEMINI_API_KEY),
        circuitState,
        requestId,
      },
      200,
      allowedOrigin,
      requestId
    );
  }

  if (url.pathname === "/readyz" && request.method === "GET") {
    const ready = Boolean(env.GEMINI_API_KEY) && circuitState !== "OPEN";
    return jsonResponse(
      {
        ok: ready,
        status: ready ? "ready" : "not_ready",
        service: "ezhil-tech-ai-gateway",
        configured: Boolean(env.GEMINI_API_KEY),
        circuitState,
        requestId,
      },
      ready ? 200 : 503,
      allowedOrigin,
      requestId
    );
  }

  if (rawOrigin && !allowedOrigin) {
    return jsonResponse({ error: "Origin not permitted.", requestId }, 403, null, requestId);
  }

  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed.", requestId }, 405, allowedOrigin, requestId);
  }

  if (!env.GEMINI_API_KEY) {
    return jsonResponse({ error: "Gateway API key not configured.", requestId }, 503, allowedOrigin, requestId);
  }

  const contentLength = Number(request.headers.get("Content-Length") || "0");
  if (contentLength > 65536) {
    return jsonResponse({ error: "Payload too large (max 64KB).", requestId }, 413, allowedOrigin, requestId);
  }

  let body: Record<string, unknown>;
  try {
    const rawBody = await request.text();
    if (rawBody.length > 65536) {
      return jsonResponse({ error: "Payload too large (max 64KB).", requestId }, 413, allowedOrigin, requestId);
    }
    body = JSON.parse(rawBody) as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: "Invalid JSON payload.", requestId }, 400, allowedOrigin, requestId);
  }

  const isLegacyUnversioned = !url.pathname.startsWith("/v1");
  const route = url.pathname.replace(/^\/v1/, "") || "/";
  const deprecationHeaders: Record<string, string> = isLegacyUnversioned
    ? { Deprecation: "true", Link: '</v1/chat>; rel="successor-version"' }
    : {};
  const fastModel = env.GEMINI_FAST_MODEL || DEFAULT_FAST_MODEL;
  const reasoningModel = env.GEMINI_REASONING_MODEL || DEFAULT_REASONING_MODEL;
  const projectId = env.FIREBASE_PROJECT_ID || DEFAULT_PROJECT_ID;

  // Admin copilot requires verified Firebase Auth allowlisted ID token
  if (route === "/admin-copilot") {
    const admin = await verifyFirebaseAdminToken(request.headers.get("Authorization"), projectId);
    if (!admin) {
      return jsonResponse(
        { error: "Unauthorized: Verified Admin Firebase ID token required.", requestId },
        401,
        allowedOrigin,
        requestId
      );
    }

    const mode = trim(body.mode, 32);
    const promptInput = trim(body.promptInput, 3000);
    const portfolioContext = trim(body.portfolioContext, 8000);
    if (!promptInput) {
      return jsonResponse({ error: "Missing promptInput.", requestId }, 400, allowedOrigin, requestId);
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
          requestId,
        });
        console.info(JSON.stringify({ level: "info", event: "admin_project_draft", requestId, durationMs: Date.now() - startedAt }));
        return jsonResponse({ ok: true, data: result, admin: admin.email, requestId }, 200, allowedOrigin, requestId, deprecationHeaders);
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
          requestId,
        });
        console.info(JSON.stringify({ level: "info", event: "admin_reply_draft", requestId, durationMs: Date.now() - startedAt }));
        return jsonResponse({ ok: true, data: result, admin: admin.email, requestId }, 200, allowedOrigin, requestId, deprecationHeaders);
      }

      return jsonResponse({ error: "Unsupported admin copilot mode.", requestId }, 400, allowedOrigin, requestId);
    } catch (err) {
      return handleUpstreamError(err, "admin_copilot_failed", "Gemini admin generation unavailable.", allowedOrigin, requestId);
    }
  }

  // Public sliding-window rate limit
  const clientIp =
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ||
    "local";
  const rate = checkRateLimit(clientIp);
  const rateHeaders: Record<string, string> = {
    "X-RateLimit-Limit": String(RATE_MAX_REQUESTS),
    "X-RateLimit-Remaining": String(rate.remaining),
    ...deprecationHeaders,
  };
  if (!rate.allowed) {
    return jsonResponse(
      { error: "Rate limit exceeded. Please try again shortly.", requestId },
      429,
      allowedOrigin,
      requestId,
      { ...rateHeaders, "Retry-After": String(rate.retryAfterSec) }
    );
  }

  const portfolioContext = trim(body.portfolioContext, 10000);

  if (route === "/chat" || route === "/") {
    const query = trim(body.query, 600);
    if (!query) {
      return jsonResponse({ error: "Query must be between 1 and 600 characters.", requestId }, 400, allowedOrigin, requestId, rateHeaders);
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
        requestId,
      });

      console.info(JSON.stringify({ level: "info", event: "chat_ok", requestId, durationMs: Date.now() - startedAt }));
      return jsonResponse({ ok: true, model: fastModel, data: result, requestId }, 200, allowedOrigin, requestId, rateHeaders);
    } catch (err) {
      return handleUpstreamError(err, "chat_failed", "Gemini response unavailable.", allowedOrigin, requestId);
    }
  }

  if (route === "/match-jd") {
    const jobDescription = trim(body.jobDescription, 2800);
    if (jobDescription.length < 15) {
      return jsonResponse({ error: "Please paste a meaningful job description (>= 15 chars).", requestId }, 400, allowedOrigin, requestId, rateHeaders);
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
        requestId,
      });
      console.info(JSON.stringify({ level: "info", event: "jd_match_ok", requestId, durationMs: Date.now() - startedAt }));
      return jsonResponse({ ok: true, model: fastModel, data: result, requestId }, 200, allowedOrigin, requestId, rateHeaders);
    } catch (err) {
      return handleUpstreamError(err, "jd_match_failed", "JD analysis temporarily unavailable.", allowedOrigin, requestId);
    }
  }

  if (route === "/polish-contact") {
    const rawNotes = trim(body.notes, 1000);
    if (rawNotes.length < 5) {
      return jsonResponse({ error: "Write a few brief notes first.", requestId }, 400, allowedOrigin, requestId, rateHeaders);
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
        requestId,
      });
      console.info(JSON.stringify({ level: "info", event: "polish_contact_ok", requestId, durationMs: Date.now() - startedAt }));
      return jsonResponse({ ok: true, model: fastModel, data: result, requestId }, 200, allowedOrigin, requestId, rateHeaders);
    } catch (err) {
      return handleUpstreamError(err, "polish_contact_failed", "Brief polishing unavailable.", allowedOrigin, requestId);
    }
  }

  return jsonResponse({ error: "Unknown gateway endpoint.", requestId }, 404, allowedOrigin, requestId, rateHeaders);
}
