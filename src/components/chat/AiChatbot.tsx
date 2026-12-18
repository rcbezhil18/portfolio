"use client";

import { Fragment, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUp, BriefcaseBusiness, Copy, Layers, Sparkles, UserRound, X } from "lucide-react";
import { askPortfolioAssistant, isAiGatewayConfigured } from "@/lib/ai-client";
import { CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { visualOf } from "@/data/project-visuals";
import type { ChatbotRouteLink, ChatCard } from "@/lib/chatbot";
import type { ChatStage, Mood } from "@/lib/motion/chat-stage";
import { prefersStill } from "@/lib/motion/env";
import { lockScroll } from "@/lib/motion/scroll";
import { useToast } from "@/components/ui/ToastProvider";
import AnswerCard from "./AnswerCard";
import HostStage from "./HostStage";

interface Message {
  id: number;
  sender: "bot" | "user";
  text: string;
  routeLink?: ChatbotRouteLink;
  card?: ChatCard;
}

export interface OpenAiEventDetail {
  prompt?: string;
  projectFocus?: string;
}

const PHONE = "(max-width: 560px)";
/** Words of an answer follow each other this closely, and a long one still ends in good time. */
const PER_WORD = 22;
const LONGEST = 1100;

const FOLDERS: Record<ChatCard["kind"], string> = {
  project: "project",
  projects: "projects",
  certificates: "certificates",
  skills: "skills",
  contact: "contact",
  resume: "resume.pdf",
  education: "education",
  about: "about",
};

/** Bold, code and plain words; each word knows its place so that they can arrive one by one. */
function words(line: string, from: { n: number }): ReactNode[] {
  return line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).flatMap((part, i) => {
    const bold = /^\*\*(.+)\*\*$/.exec(part);
    const code = /^`(.+)`$/.exec(part);
    const text = bold?.[1] ?? code?.[1] ?? part;
    const Tag = bold ? "strong" : code ? "code" : Fragment;
    return (
      <Tag key={i}>
        {text.split(/(\s+)/).map((w, k) =>
          w.trim() ? (
            <span key={k} className="w" style={{ "--w": `${Math.min(LONGEST, from.n++ * PER_WORD)}ms` } as CSSProperties}>
              {w}
            </span>
          ) : (
            w
          )
        )}
      </Tag>
    );
  });
}

/** Paragraphs and lists from the little Markdown that answers use. */
function Answer({ text }: { text: string }) {
  const from = { n: 0 };
  const blocks: ReactNode[] = [];
  let list: ReactNode[] = [];
  let List: "ul" | "ol" = "ul";
  const close = () => {
    if (list.length) blocks.push(<List key={blocks.length}>{list}</List>);
    list = [];
  };
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    const item = /^([-*•]|\d+[.)])\s+(.*)$/.exec(line);
    if (item) {
      const kind = /\d/.test(item[1]) ? "ol" : "ul";
      if (kind !== List) close();
      List = kind;
      list.push(<li key={list.length}>{words(item[2], from)}</li>);
    } else if (line) {
      close();
      blocks.push(<p key={blocks.length}>{words(line.replace(/^#+\s*/, ""), from)}</p>);
    }
  }
  close();
  return <>{blocks}</>;
}

const STARTERS = [
  { icon: Layers, label: "Show me his projects" },
  { icon: Sparkles, label: "What can he do?" },
  { icon: UserRound, label: "Who is Ezhil?" },
  { icon: BriefcaseBusiness, label: "Is he free to hire?" },
];

/** On a project's own page, that project comes first. */
function startersFor(pathname: string) {
  const id = /^\/projects\/([\w-]+)/.exec(pathname)?.[1];
  const project = CURATED_PROJECTS.find((p) => p.id === id);
  return project ? [{ icon: Layers, label: `How does ${visualOf(project).name} work?` }, ...STARTERS.slice(1)] : STARTERS;
}

export default function AiChatbot({ open, onClose, startWith }: { open: boolean; onClose: () => void; startWith?: OpenAiEventDetail }) {
  const pathname = usePathname() ?? "/";
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [mood, setMood] = useState<Mood>("idle");
  const [asked, setAsked] = useState("");
  const [looking, setLooking] = useState("ezhil.tech");
  const [focus, setFocus] = useState<string | undefined>(startWith?.projectFocus);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [source, setSource] = useState<"gemini" | "local-fallback">(isAiGatewayConfigured() ? "gemini" : "local-fallback");
  const { showToast } = useToast();

  const panel = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const stage = useRef<ChatStage | null>(null);
  const setStage = useCallback((s: ChatStage | null) => {
    stage.current = s;
  }, []);
  const history = useRef<Message[]>([]);
  const count = useRef(0);
  const rest = useRef<ReturnType<typeof setTimeout>>(undefined);
  const busy = mood === "think";

  const add = useCallback((m: Omit<Message, "id">) => {
    const message = { ...m, id: ++count.current };
    history.current = [...history.current, message];
    setMessages(history.current);
  }, []);

  const send = useCallback(
    async (text: string, focusOverride?: string) => {
      const clean = text.trim();
      if (!clean) return;
      const before = history.current.slice(-6).map((m) => ({ sender: m.sender, text: m.text }));
      clearTimeout(rest.current);
      add({ sender: "user", text: clean });
      setInput("");
      setAsked(clean);
      setLooking("ezhil.tech");
      setMood("think");

      // Long enough to see him look it up, short enough not to wait for it.
      const [reply] = await Promise.all([
        askPortfolioAssistant({ query: clean, history: before, projectFocus: focusOverride ?? focus }),
        new Promise((r) => setTimeout(r, prefersStill() ? 0 : 850)),
      ]);
      const answer = (reply.card && reply.source !== "gemini" && reply.short) || reply.message;
      setSource(reply.source);
      setLooking(reply.card ? (reply.card.kind === "project" ? reply.card.id.split("-")[0] : FOLDERS[reply.card.kind]) : "ezhil.tech");
      add({ sender: "bot", text: answer, routeLink: reply.routeLink, card: reply.card });
      setSuggestions(reply.suggestedPrompts?.length ? reply.suggestedPrompts : ["Show me his projects", "What can he do?", "How do I contact him?"]);
      setMood("say");
      rest.current = setTimeout(
        () => {
          setMood("idle");
          if (reply.cheer) stage.current?.cheer();
        },
        Math.min(LONGEST, answer.split(/\s+/).length * PER_WORD) + 260
      );
    },
    [add, focus]
  );
  useEffect(() => () => clearTimeout(rest.current), []);

  // A question can arrive together with the click that loaded this component, or later.
  const first = useRef(startWith);
  useEffect(() => {
    const now = first.current;
    first.current = undefined;
    if (now?.prompt) void send(now.prompt, now.projectFocus);
  }, [send]);
  useEffect(() => {
    const onAsk = (e: Event) => {
      const detail = (e as CustomEvent<OpenAiEventDetail>).detail || {};
      if (detail.projectFocus) setFocus(detail.projectFocus);
      if (detail.prompt) void send(detail.prompt, detail.projectFocus);
    };
    window.addEventListener("ezhil:open-ai", onAsk);
    return () => window.removeEventListener("ezhil:open-ai", onAsk);
  }, [send]);

  // The newest question stays at the top, so that its answer is read from the start.
  useEffect(() => {
    const box = list.current;
    const last = Array.from(box?.querySelectorAll<HTMLElement>(".said.me") ?? []).at(-1);
    if (!box || !last) return;
    const id = requestAnimationFrame(() => box.scrollTo?.({ top: last.offsetTop - 14, behavior: prefersStill() ? "auto" : "smooth" }));
    return () => cancelAnimationFrame(id);
  }, [messages, busy]);

  // Keyboard, focus, and on phones the page behind.
  useEffect(() => {
    if (!open) return;
    const back = document.activeElement as HTMLElement | null;
    const phone = window.matchMedia?.(PHONE).matches ?? false;
    const unlock = phone ? lockScroll() : () => {};
    const wait = setTimeout(() => (phone ? panel.current : field.current)?.focus({ preventScroll: true }), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && panel.current?.contains(document.activeElement)) onClose();
    };
    window.addEventListener("keydown", onKey);

    // The on-screen keyboard makes the window smaller; the chat follows it.
    const vv = window.visualViewport;
    const fit = () => {
      const el = panel.current;
      if (!el || !vv || !phone) return;
      el.style.setProperty("--vh", `${vv.height}px`);
      el.style.setProperty("--vt", `${vv.offsetTop}px`);
      // With the keyboard up he stays, only smaller, unless there is no room at all.
      const keys = vv.height < window.innerHeight * 0.75;
      if (keys) el.dataset.keys = vv.height < 400 ? "tight" : "some";
      else delete el.dataset.keys;
    };
    fit();
    vv?.addEventListener("resize", fit);
    vv?.addEventListener("scroll", fit);
    return () => {
      clearTimeout(wait);
      unlock();
      window.removeEventListener("keydown", onKey);
      vv?.removeEventListener("resize", fit);
      vv?.removeEventListener("scroll", fit);
      const button = back?.isConnected && back !== document.body ? back : document.querySelector<HTMLElement>(".chat-open");
      button?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text.replace(/\*\*|`/g, ""));
      showToast("Answer copied", "success");
    } catch {
      showToast("Copy unavailable in this browser", "error");
    }
  };

  const leave = () => {
    // On a phone the chat covers the page it leads to.
    if (window.matchMedia?.("(max-width: 900px)").matches) onClose();
  };
  const still = typeof window !== "undefined" && prefersStill();
  const about = focus && /Project Title: ([^:\n]+)/.exec(focus)?.[1].trim();
  // It grows by itself (chatGrow in chat.css) and goes back into the button here.
  const grown = "circle(150% at calc(100% - 30px) calc(100% - 30px))";
  const small = "circle(29px at calc(100% - 30px) calc(100% - 30px))";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="chat"
          ref={panel}
          role="dialog"
          aria-label="Ask about Ezhil"
          tabIndex={-1}
          data-lenis-prevent
          className="chat"
          initial={{ opacity: still ? 0 : 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: still ? 0 : 1, transition: { duration: still ? 0.15 : 0.42 } }}
        >
          <motion.i
            className="chat-shade"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.4, delay: 0.3 } }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
          />
          <motion.div
            className="chat-in"
            exit={still ? undefined : { clipPath: [grown, small], transition: { duration: 0.42, ease: [0.6, 0, 0.3, 1] } }}
          >
            <header className="chat-top on-velvet">
              <div className="chat-title">
                <h2 className="display">Ask about Ezhil</h2>
                <p data-ai-source={source}>{source === "gemini" ? "AI assistant, here to help" : "Answers from this site"}</p>
              </div>
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Close AI assistant chat">
                <X aria-hidden="true" />
              </button>
              <HostStage mood={mood} text={input} asked={asked} looking={looking} onStage={setStage} />
            </header>

            <div ref={list} className="chat-log" role="log" aria-live="polite">
              {messages.length === 0 && (
                <div className="chat-start">
                  <p className="display d4">What would you like to know?</p>
                  <ul>
                    {startersFor(pathname).map((s, i) => (
                      <li key={s.label} style={{ "--i": i } as CSSProperties}>
                        <button type="button" onClick={() => void send(s.label)}>
                          <s.icon aria-hidden="true" />
                          <span>{s.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {messages.map((m) =>
                m.sender === "user" ? (
                  <p key={m.id} className="said me">
                    {m.text}
                  </p>
                ) : (
                  <div key={m.id} className="said">
                    <div className="answer">
                      <Answer text={m.text} />
                    </div>
                    {m.card && (
                      <div className="ans-wrap" style={{ "--w": `${Math.min(LONGEST, m.text.split(/\s+/).length * PER_WORD) * 0.6}ms` } as CSSProperties}>
                        <AnswerCard card={m.card} onLeave={leave} onAsk={(t) => void send(t)} />
                      </div>
                    )}
                    <p className="said-do">
                      {m.routeLink && !m.card && (
                        <Link href={m.routeLink.href} onClick={leave} className="tl tl-on">
                          {m.routeLink.label} <ArrowRight aria-hidden="true" />
                        </Link>
                      )}
                      <button type="button" onClick={() => void copy(m.text)} aria-label="Copy this answer" title="Copy this answer">
                        <Copy aria-hidden="true" />
                      </button>
                    </p>
                  </div>
                )
              )}
              {busy && (
                <p className="said wait" role="status" aria-label="Looking it up">
                  <i />
                  <i />
                  <i />
                </p>
              )}
            </div>

            <footer className="chat-foot">
              {messages.length > 0 && suggestions.length > 0 && !busy && (
                <div className="chat-next" key={messages.length}>
                  {suggestions.map((s, i) => (
                    <button key={s} type="button" style={{ "--i": i } as CSSProperties} onClick={() => void send(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              )}
              {about && (
                <button type="button" className="chat-about" onClick={() => setFocus(undefined)} aria-label={`Stop talking only about ${about}`}>
                  About {about} <X aria-hidden="true" />
                </button>
              )}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!busy) void send(input);
                }}
              >
                <input
                  ref={field}
                  type="text"
                  value={input}
                  maxLength={600}
                  aria-label="Your question"
                  placeholder="Type your question"
                  enterKeyHint="send"
                  autoComplete="off"
                  onChange={(e) => {
                    setInput(e.target.value);
                    stage.current?.key();
                    if (mood === "idle" || mood === "listen") setMood(e.target.value ? "listen" : "idle");
                  }}
                />
                <button type="submit" aria-label="Send message" disabled={!input.trim() || busy}>
                  <ArrowUp aria-hidden="true" />
                </button>
              </form>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
