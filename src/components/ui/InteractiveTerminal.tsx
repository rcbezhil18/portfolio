"use client";

import { useEffect, useState, useRef } from "react";
import { Terminal as TerminalIcon, X, Maximize2, Minimize2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { askPortfolioAssistant } from "@/lib/ai-client";
import { CURATED_BIO, CURATED_CERTIFICATES, CURATED_EDUCATION, CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { GENERAL_RESUME } from "@/data/general-resume";
import { visualOf } from "@/data/project-visuals";

interface HistoryItem {
  command: string;
  output: string;
  isError?: boolean;
}

export default function InteractiveTerminal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: "system-init",
      output: "Welcome to ezhil.tech.\nType 'help' to see the commands.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = async (cmd: string) => {
    const trimmed = cmd.trim();
    const lower = trimmed.toLowerCase();
    let output = "";
    let isError = false;

    if (lower.startsWith("ask ") || lower.startsWith("explain ")) {
      const prompt = trimmed.replace(/^(ask|explain)\s+/i, "").trim();
      setInput("");
      if (!prompt) {
        setHistory((prev) => [
          ...prev,
          { command: cmd, output: "Usage: ask <your question about Ezhil's projects, stack, or certs>", isError: true },
        ]);
        return;
      }
      setThinking(true);
      try {
        const res = await askPortfolioAssistant({ query: prompt });
        const cleanReply = res.message.replace(/\*\*/g, "");
        const tag = res.source === "gemini" ? "[Gemini AI]" : "[ezhil.tech]";
        setHistory((prev) => [
          ...prev,
          { command: cmd, output: `${tag}\n${cleanReply}` },
        ]);
      } finally {
        setThinking(false);
      }
      return;
    }

    switch (lower) {
      case "help":
        output = `Commands:
  about           - Who Ezhilarasan M is
  projects        - Projects with case studies
  skills          - Languages, frameworks and tools
  certs           - Certificates
  education       - College and CGPA
  contact         - Email, WhatsApp and links
  ask <question>  - Ask the assistant
  clear           - Clear the screen
  exit            - Close the terminal`;
        break;
      case "about":
        output = CURATED_BIO.biography;
        break;
      case "projects":
        output = CURATED_PROJECTS.map((p, i) => `${i + 1}. ${visualOf(p).name}\n   ${visualOf(p).line}\n   ${p.liveUrl}`).join("\n");
        break;
      case "skills":
        output = GENERAL_RESUME.skills.map((g) => `${g.label}: ${g.items}`).join("\n");
        break;
      case "certs":
        output = CURATED_CERTIFICATES.map((c) => `- ${c.title}, ${c.issuer}${c.scoreOrLevel ? ` (${c.scoreOrLevel})` : ""}`).join("\n");
        break;
      case "education":
        output = CURATED_EDUCATION.map((e) => `${e.degree}\n${e.institution}, ${e.duration}\n${e.score}`).join("\n\n");
        break;
      case "gpa":
        output = "Current CGPA: 7.57 — Ramco Institute of Technology (Autonomous)";
        break;
      case "contact":
        output =
          "Website: https://ezhil.tech\nEmail: rcbezhil18@gmail.com\nWhatsApp / Phone: +91 87542 63278\nGitHub: https://github.com/rcbezhil18\nLinkedIn: https://linkedin.com/in/ezhilarasan--m";
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      case "exit":
      case "close":
        onClose();
        setInput("");
        return;
      case "":
        output = "";
        break;
      default:
        output = `Command not found: '${trimmed}'. Type 'help' for options.`;
        isError = true;
        break;
    }

    setHistory((prev) => [...prev, { command: cmd, output, isError }]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !thinking) {
      void handleCommand(input);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-2.5 sm:p-4 bg-[var(--scrim)]">
          <motion.div
            data-terminal="true"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.32, ease: [0.16, 0.84, 0.24, 1] }}
            className={`w-full overflow-hidden rounded-xl border border-white/10 bg-[#0f0919] shadow-2xl ${
              isFullscreen ? "h-[90dvh] max-w-6xl" : "max-w-3xl h-[80dvh] sm:h-[460px]"
            }`}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#1a1129] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <button
                    onClick={onClose}
                    className="h-3 w-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors cursor-pointer"
                    title="Close"
                  />
                  <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <button
                    onClick={() => setIsFullscreen(!isFullscreen)}
                    className="h-3 w-3 rounded-full bg-green-500/80 hover:bg-green-500 transition-colors cursor-pointer"
                    title="Toggle size"
                  />
                </div>
                <span className="ml-3 font-mono text-xs text-white/60 flex items-center gap-1.5">
                  <TerminalIcon className="w-3.5 h-3.5 text-violet-400" />
                  ezhil@ezhil.tech: ~
                </span>
              </div>

              <div className="flex items-center gap-2 text-white/40">
                <button
                  type="button"
                  aria-label={isFullscreen ? "Make the terminal smaller" : "Make the terminal larger"}
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="p-2 hover:text-white transition-colors cursor-pointer"
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button type="button" aria-label="Close terminal" onClick={onClose} className="p-2 hover:text-white transition-colors cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              data-lenis-prevent
              className="h-[calc(100%-82px)] sm:h-[calc(100%-44px)] overflow-y-auto p-3 sm:p-4 font-mono text-xs sm:text-sm text-[#c9d1d9] space-y-3"
              onClick={() => inputRef.current?.focus()}
            >
              {history.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  {item.command !== "system-init" && (
                    <div className="flex items-center gap-2 text-violet-400">
                      <span className="text-emerald-400">ezhil@ezhil.tech:~$</span>
                      <span className="text-white">{item.command}</span>
                    </div>
                  )}
                  {item.output && (
                    <div
                      className={`whitespace-pre-wrap leading-relaxed ${
                        item.isError ? "text-red-400" : "text-white/80"
                      }`}
                    >
                      {item.output}
                    </div>
                  )}
                </div>
              ))}

              {thinking && (
                <div className="text-violet-300/80 text-xs animate-pulse">
                  Querying portfolio assistant...
                </div>
              )}

              <div className="flex items-center gap-2 pt-1">
                <span className="text-emerald-400 shrink-0">ezhil@ezhil.tech:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-transparent text-sm text-white focus:outline-none placeholder-white/20"
                  placeholder="Type command (help, projects, ask <question>)..."
                  autoComplete="off"
                  spellCheck="false"
                />
              </div>
              <div ref={bottomRef} />
            </div>

            <div className="sm:hidden flex items-center gap-1.5 px-3 py-1.5 border-t border-white/10 bg-[#1a1129] overflow-x-auto no-scrollbar">
              {["help", "projects", "skills", "contact", "clear"].map((quickCmd) => (
                <button
                  key={quickCmd}
                  type="button"
                  onClick={() => void handleCommand(quickCmd)}
                  className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-violet-300 shrink-0"
                >
                  {quickCmd}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
