import { describe, it, expect, vi, afterEach } from "vitest";
import { buildPortfolioSystemContext, buildProjectFocusContext } from "@/lib/ai-context";
import { CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { sanitizeInternalRouteLink } from "@/lib/ai-client";
import { handleGatewayRequest } from "../ai-gateway/src/core";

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

  it("blocks disallowed CORS origins on the Edge AI Gateway", async () => {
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
  });

  it("rejects unauthenticated requests to admin-copilot with 401", async () => {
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
