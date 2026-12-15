import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { buildPortfolioSystemContext, buildProjectFocusContext } from "@/lib/ai-context";
import { CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { sanitizeInternalRouteLink } from "@/lib/ai-client";
import { handleGatewayRequest, resetGatewayStateForTests } from "../ai-gateway/src/core";

beforeEach(() => {
  resetGatewayStateForTests();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("AI Grounding & Security Guardrails", () => {
  it("builds compact grounded context with all verified projects and contacts", () => {
    const ctx = buildPortfolioSystemContext();
    expect(ctx).toContain("Alamaari Interiors");
    expect(ctx).toContain("Medflix");
    expect(ctx).toContain("NPTEL26CS162S867601184");
    expect(ctx).toContain("ezhil.tech");
    expect(ctx).toContain("rcbezhil18@gmail.com");
    expect(ctx).not.toContain("mu8754263278");
    expect(ctx.length).toBeLessThan(9000);
  });

  it("formats focused architecture context for a single project", () => {
    const medflix = CURATED_PROJECTS.find((p) => p.id === "medflix");
    expect(medflix).toBeDefined();
    const focus = buildProjectFocusContext(medflix!);
    expect(focus).toContain("Route: /projects/medflix");
    expect(focus).toContain("Database Schema:");
  });

  it("sanitizes actionRoute to verified internal portfolio routes only", () => {
    expect(sanitizeInternalRouteLink("/projects/medflix")).toEqual({
      label: "Open Medflix",
      href: "/projects/medflix",
    });
    expect(sanitizeInternalRouteLink("https://evil.example")).toBeUndefined();
    expect(sanitizeInternalRouteLink("//evil.example")).toBeUndefined();
    expect(sanitizeInternalRouteLink("javascript:alert(1)")).toBeUndefined();
  });

  it("blocks disallowed CORS origins and unallowlisted localhost ports in prod mode", async () => {
    const req = new Request("https://ai.ezhil.tech/v1/chat", {
      method: "POST",
      headers: {
        Origin: "https://untrusted.example.com",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: "Hello" }),
    });
    const res = await handleGatewayRequest(req, { GEMINI_API_KEY: "test-key" });
    expect(res.status).toBe(403);
    expect(res.headers.get("X-Request-Id")).toBeTruthy();

    const arbitraryPortReq = new Request("https://ai.ezhil.tech/v1/chat", {
      method: "POST",
      headers: {
        Origin: "http://localhost:9999",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: "Hello" }),
    });
    const resPort = await handleGatewayRequest(arbitraryPortReq, { GEMINI_API_KEY: "test-key" });
    expect(resPort.status).toBe(403);
  });

  it("exposes /healthz liveness and /readyz readiness probes", async () => {
    const healthReq = new Request("https://ai.ezhil.tech/healthz", { method: "GET" });
    const healthRes = await handleGatewayRequest(healthReq, {});
    expect(healthRes.status).toBe(200);
    expect(healthRes.headers.get("X-Content-Type-Options")).toBe("nosniff");

    const notReadyReq = new Request("https://ai.ezhil.tech/readyz", { method: "GET" });
    const notReadyRes = await handleGatewayRequest(notReadyReq, {});
    expect(notReadyRes.status).toBe(503);

    const readyRes = await handleGatewayRequest(notReadyReq, { GEMINI_API_KEY: "k" });
    expect(readyRes.status).toBe(200);
  });

  it("rejects unauthenticated and forged-token requests to admin-copilot with 401", async () => {
    const req = new Request("https://ai.ezhil.tech/v1/admin-copilot", {
      method: "POST",
      headers: {
        Origin: "https://ezhil.tech",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ mode: "project-draft", promptInput: "Test notes" }),
    });
    const res = await handleGatewayRequest(req, { GEMINI_API_KEY: "test-key" });
    expect(res.status).toBe(401);

    const forgedToken = [
      btoa(JSON.stringify({ alg: "none", kid: "fake" })),
      btoa(JSON.stringify({ aud: "other", exp: Math.floor(Date.now() / 1000) + 3600, email: "attacker@evil.com", email_verified: true })),
      "sig",
    ].join(".");
    const forgedReq = new Request("https://ai.ezhil.tech/v1/admin-copilot", {
      method: "POST",
      headers: {
        Origin: "https://ezhil.tech",
        Authorization: `Bearer ${forgedToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ mode: "project-draft", promptInput: "Test notes" }),
    });
    const forgedRes = await handleGatewayRequest(forgedReq, { GEMINI_API_KEY: "test-key" });
    expect(forgedRes.status).toBe(401);
  });

  it("enforces payload size limit (413) and sliding-window rate limit with Retry-After (429)", async () => {
    const hugeBody = JSON.stringify({ query: "x".repeat(70000) });
    const hugeReq = new Request("https://ai.ezhil.tech/v1/chat", {
      method: "POST",
      headers: {
        Origin: "https://ezhil.tech",
        "Content-Type": "application/json",
      },
      body: hugeBody,
    });
    const hugeRes = await handleGatewayRequest(hugeReq, { GEMINI_API_KEY: "test-key" });
    expect(hugeRes.status).toBe(413);

    vi.spyOn(globalThis, "fetch").mockImplementation(async () =>
      new Response(
        JSON.stringify({
          steps: [{ type: "model_output", content: [{ type: "text", text: JSON.stringify({ reply: "ok", suggestedPrompts: ["Projects"] }) }] }],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );

    let lastStatus = 200;
    let retryAfter: string | null = null;
    for (let i = 0; i < 21; i += 1) {
      const r = await handleGatewayRequest(
        new Request("https://ai.ezhil.tech/v1/chat", {
          method: "POST",
          headers: {
            Origin: "https://ezhil.tech",
            "CF-Connecting-IP": "203.0.113.55",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ query: "Hi" }),
        }),
        { GEMINI_API_KEY: "test-key" }
      );
      lastStatus = r.status;
      retryAfter = r.headers.get("Retry-After");
    }
    expect(lastStatus).toBe(429);
    expect(Number(retryAfter)).toBeGreaterThanOrEqual(1);
  });

  it("trips circuit breaker after 5 consecutive upstream failures and fails fast (503)", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("upstream error", { status: 500 })
    );

    for (let i = 0; i < 5; i += 1) {
      const r = await handleGatewayRequest(
        new Request("https://ai.ezhil.tech/v1/chat", {
          method: "POST",
          headers: {
            Origin: "https://ezhil.tech",
            "CF-Connecting-IP": `203.0.113.${i + 1}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ query: "Hi" }),
        }),
        { GEMINI_API_KEY: "test-key" }
      );
      expect(r.status).toBe(502);
    }

    const fastFail = await handleGatewayRequest(
      new Request("https://ai.ezhil.tech/v1/chat", {
        method: "POST",
        headers: {
          Origin: "https://ezhil.tech",
          "CF-Connecting-IP": "203.0.113.99",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: "Hi" }),
      }),
      { GEMINI_API_KEY: "test-key" }
    );
    expect(fastFail.status).toBe(503);
    expect(fastFail.headers.get("Retry-After")).toBe("30");
  });

  it("calls Gemini Interactions REST cleanly and returns structured reply", async () => {
    const fakeInteraction = {
      id: "int-1",
      status: "completed",
      steps: [
        {
          type: "model_output",
          content: [
            {
              type: "text",
              text: JSON.stringify({
                reply: "Medflix won 1st Prize at RIT Project Expo 2026.",
                suggestedPrompts: ["View Signify", "Tech Stack"],
                actionRoute: "/projects/medflix",
              }),
            },
          ],
        },
      ],
    };

    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify(fakeInteraction), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    const req = new Request("https://ai.ezhil.tech/v1/chat", {
      method: "POST",
      headers: {
        Origin: "https://ezhil.tech",
        "CF-Connecting-IP": "198.51.100.1",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: "Tell me about Medflix", portfolioContext: "Medflix details" }),
    });

    const res = await handleGatewayRequest(req, { GEMINI_API_KEY: "test-secret-never-leaked" });
    expect(res.status).toBe(200);
    const json = (await res.json()) as { ok: boolean; data: { reply: string; actionRoute: string } };
    expect(json.ok).toBe(true);
    expect(json.data.actionRoute).toBe("/projects/medflix");
    expect(fetchMock).toHaveBeenCalledWith(
      "https://generativelanguage.googleapis.com/v1beta/interactions",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({ "x-goog-api-key": "test-secret-never-leaked" }),
      })
    );
  });
});
