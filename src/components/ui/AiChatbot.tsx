"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { MessageSquare, Send, X, Bot, User, ArrowUpRight, Sparkles, Copy } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { askPortfolioAssistant, isAiGatewayConfigured } from "@/lib/ai-client";
import type { ChatbotRouteLink } from "@/lib/chatbot";
import { useToast } from "@/components/ui/ToastProvider";

interface Message {
  sender: "bot" | "user";
  text: string;
  timestamp: Date;
  routeLink?: ChatbotRouteLink;
  source?: "gemini" | "local-fallback";
}

interface OpenAiEventDetail {
  prompt?: string;
  projectFocus?: string;
}

function renderInlineMarkdown(line: string) {
  const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={idx} className="px-1 py-0.5 rounded bg-white/10 text-violet-200 font-mono text-[11px]">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export default function AiChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hi there! I am Ezhil's digital assistant. Ask me anything about his flagship projects, system architectures, certifications, or career goals!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activeProjectFocus, setActiveProjectFocus] = useState<string | undefined>(undefined);
  const [suggestions, setSuggestions] = useState<string[]>([
    "Top projects?",
    "Technical skills",
    "Study status / CGPA",
    "Contact Info",
  ]);
  const [lastSource, setLastSource] = useState<"gemini" | "local-fallback">(
    isAiGatewayConfigured() ? "gemini" : "local-fallback"
  );
  const { showToast } = useToast();

  const handleCopyReply = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast("Response copied to clipboard", "success");
    } catch {
      showToast("Copy failed in this browser context", "error");
    }
  };

  const messagesRef = useRef<Message[]>(messages);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesRef.current = messages;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = useCallback(
    async (textToSend: string, focusOverride?: string) => {
      const clean = textToSend.trim();
      if (!clean) return;

      const userMsg: Message = {
        sender: "user",
        text: clean,
        timestamp: new Date(),
      };

      const historySnapshot = messagesRef.current.slice(-6).map((m) => ({
        sender: m.sender,
        text: m.text,
      }));

      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsTyping(true);

      const focusToUse = focusOverride ?? activeProjectFocus;

      try {
        const [response] = await Promise.all([
          askPortfolioAssistant({
            query: clean,
            history: historySnapshot,
            projectFocus: focusToUse,
          }),
          new Promise((resolve) => setTimeout(resolve, 350)),
        ]);

        const botMsg: Message = {
          sender: "bot",
          text: response.message,
          timestamp: new Date(),
          routeLink: response.routeLink,
          source: response.source,
        };
        setLastSource(response.source);
        setMessages((prev) => [...prev, botMsg]);

        if (response.suggestedPrompts?.length) {
          setSuggestions(response.suggestedPrompts);
        } else {
          setSuggestions(["Show technical skills", "Top projects?", "Contact Info"]);
        }
      } finally {
        setIsTyping(false);
      }
    },
    [activeProjectFocus]
  );

  useEffect(() => {
    const onOpenAi = (event: Event) => {
      const custom = event as CustomEvent<OpenAiEventDetail>;
      const detail = custom.detail || {};
      setIsOpen(true);
      if (detail.projectFocus) {
        setActiveProjectFocus(detail.projectFocus);
      }
      if (detail.prompt) {
        void handleSend(detail.prompt, detail.projectFocus);
      }
    };
    window.addEventListener("ezhil:open-ai", onOpenAi);
    return () => window.removeEventListener("ezhil:open-ai", onOpenAi);
  }, [handleSend]);

  return (
    <>
      <motion.button
        type="button"
        data-floating-utility="true"
        aria-label={isOpen ? "Close AI assistant chat" : "Open AI assistant chat"}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-[4.5rem] sm:bottom-6 right-3 sm:right-6 z-40 p-3 sm:p-4 rounded-full bg-violet-600 hover:bg-violet-500 text-white shadow-2xl transition-transform active:scale-95 cursor-pointer flex items-center justify-center border border-violet-400/20 print:hidden"
        whileHover={{ scale: 1.1 }}
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.2, delay: 0.05 }}
      >
        {isOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-2.5 bottom-[4.75rem] sm:inset-auto sm:bottom-24 sm:right-6 z-50 sm:w-full sm:max-w-sm h-[min(450px,calc(100dvh-8.75rem))] sm:h-[min(500px,calc(100vh-11rem))] flex flex-col rounded-2xl border border-white/10 bg-slate-950/90 shadow-2xl backdrop-blur-xl overflow-hidden glass-panel print:hidden"
          >
            <div className="flex items-center justify-between gap-2 bg-violet-600/10 px-3.5 py-2.5 sm:px-4 sm:py-3.5 border-b border-white/5 select-none">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="p-1.5 rounded-full bg-violet-600/25">
                  <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-violet-400" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-white">Ezhil&apos;s Assistant</h4>
                  <p data-ai-source={lastSource} className="text-[10px] text-green-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    {lastSource === "gemini" ? "Online | Gemini AI" : "Online | Portfolio AI"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {activeProjectFocus && (
                  <button
                    type="button"
                    onClick={() => setActiveProjectFocus(undefined)}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/20 border border-violet-400/30 text-violet-300 hover:bg-violet-500/30 inline-flex items-center gap-1 cursor-pointer"
                    title="Clear project focus"
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    Scoped
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Dismiss assistant"
                  className="sm:hidden p-1.5 rounded-lg bg-white/5 text-white/60 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 p-3 sm:p-4 overflow-y-auto space-y-3 sm:space-y-4 no-scrollbar">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-2.5 max-w-[88%] ${
                    msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                  }`}
                >
                  <div
                    className={`p-1.5 rounded-full h-8 w-8 flex items-center justify-center shrink-0 ${
                      msg.sender === "user"
                        ? "bg-cyan-950 text-cyan-400"
                        : "bg-violet-950 text-violet-400"
                    }`}
                  >
                    {msg.sender === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  <div className="space-y-1.5">
                    <div
                      className={`p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-cyan-600 text-white rounded-tr-none"
                          : "bg-white/5 text-white/90 border border-white/5 rounded-tl-none"
                      }`}
                    >
                      {msg.text.split("\n").map((line, lIdx) => (
                        <p key={lIdx} className={lIdx > 0 ? "mt-1.5" : ""}>
                          {renderInlineMarkdown(line)}
                        </p>
                      ))}
                    </div>
                    {msg.sender === "bot" && (
                      <div className="flex flex-wrap items-center gap-2">
                        {msg.routeLink && (
                          <Link
                            href={msg.routeLink.href}
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-violet-600/20 hover:bg-violet-600/35 border border-violet-500/30 text-[11px] font-medium text-violet-300 transition-colors"
                          >
                            {msg.routeLink.label}
                            <ArrowUpRight className="w-3 h-3" />
                          </Link>
                        )}
                        <button
                          type="button"
                          onClick={() => void handleCopyReply(msg.text)}
                          aria-label="Copy response"
                          title="Copy reply"
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] text-white/60 hover:text-white transition-colors cursor-pointer"
                        >
                          <Copy className="w-2.5 h-2.5" />
                          Copy
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2.5 max-w-[80%] mr-auto" role="status" aria-label="Assistant is thinking">
                  <div className="p-1.5 rounded-full h-8 w-8 flex items-center justify-center bg-violet-950 text-violet-400 shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="px-3.5 py-2.5 bg-white/5 border border-white/5 rounded-2xl rounded-tl-none flex items-center gap-2.5">
                    <div className="flex items-end gap-1 h-3.5" aria-hidden="true">
                      {[0, 0.14, 0.28, 0.42].map((d, i) => (
                        <span
                          key={i}
                          className="w-1 h-3.5 rounded-full bg-gradient-to-t from-violet-500 to-cyan-400 origin-bottom"
                          style={{ animation: `eqPulse 0.72s ease-in-out ${d}s infinite` }}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-white/55 font-medium">Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="px-4 py-2 border-t border-white/5 flex gap-2 overflow-x-auto no-scrollbar whitespace-nowrap bg-black/10">
              {suggestions.map((sug, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => void handleSend(sug)}
                  className="px-3 py-1 rounded-full bg-white/5 border border-white/5 hover:border-violet-500/50 hover:bg-violet-600/10 text-xs text-white/70 hover:text-white transition-all cursor-pointer"
                >
                  {sug}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleSend(input);
              }}
              className="flex items-center gap-2 border-t border-white/5 p-3 bg-slate-950/60"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask something..."
                className="flex-1 bg-transparent text-base sm:text-sm text-white placeholder-white/30 outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!input.trim() || isTyping}
                className="p-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
