import { readFileSync } from "node:fs";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import AiChatbot from "@/components/chat/AiChatbot";
import { offerFor } from "@/components/chat/ChatButton";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { cardFor, getChatbotResponse } from "@/lib/chatbot";

vi.mock("next/navigation", () => ({ usePathname: () => "/projects/medflix" }));
// The answers on this site, without the AI service.
vi.stubEnv("NEXT_PUBLIC_AI_GATEWAY_URL", "off");
afterEach(cleanup);

describe("what the assistant answers with", () => {
  it("has a card for each thing people ask about", () => {
    const kinds = {
      "Show me his projects": "projects",
      "What can he do?": "skills",
      "Who is Ezhil?": "about",
      "Is he free to hire?": "contact",
      "How do I contact him?": "contact",
      "Show me his certificates": "certificates",
      "What does he study?": "education",
      "Open his resume": "resume",
      "How does Medflix work?": "project",
    };
    for (const [question, kind] of Object.entries(kinds)) expect(getChatbotResponse(question).card?.kind, question).toBe(kind);
  });

  it("only suggests questions it can answer itself", () => {
    const asked = ["Show me his projects", "thanks", "hello", "something else", ...CURATED_PROJECTS.map((p) => `Tell me about ${p.title.split(" : ")[0]}`)];
    for (const q of asked) for (const s of getChatbotResponse(q).suggestedPrompts ?? []) expect(getChatbotResponse(s).card, s).toBeDefined();
  });

  it("gives the AI's answers a card from the question, or from the page they point to", () => {
    expect(cardFor("Tell me about Signify").card).toEqual({ kind: "project", id: "signify" });
    expect(cardFor("anything", "/projects/medflix").card).toEqual({ kind: "project", id: "medflix" });
    expect(cardFor("anything", "/resume").card).toEqual({ kind: "resume" });
    expect(cardFor("anything", "/projects/unknown").card).toBeUndefined();
  });
});

describe("the chat window", () => {
  it("starts with the project of the page, answers it, and shows its card", async () => {
    expect(offerFor("/projects/medflix")).toContain("Medflix");
    render(
      <ToastProvider>
        <AiChatbot open onClose={() => {}} />
      </ToastProvider>
    );
    fireEvent.click(screen.getByRole("button", { name: "How does Medflix work?" }));
    await waitFor(() => expect(screen.getByRole("link", { name: "Medflix case study" })).toBeTruthy(), { timeout: 3000 });
    expect(screen.getByRole("log").textContent).toContain("pharmacist");
  });

  it("closes with Escape", () => {
    const close = vi.fn();
    render(
      <ToastProvider>
        <AiChatbot open onClose={close} />
      </ToastProvider>
    );
    screen.getByRole("textbox", { name: "Your question" }).focus();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(close).toHaveBeenCalledOnce();
  });

  it("uses one picture for the button, and it is light", () => {
    expect(readFileSync("public/stage/chat-host.webp").length).toBeLessThan(40 * 1024);
  });
});
