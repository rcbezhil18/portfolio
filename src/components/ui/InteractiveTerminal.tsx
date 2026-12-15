"use client";

import { useEffect, useState, useRef } from "react";
import { Terminal as TerminalIcon, X, Maximize2, Minimize2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { askPortfolioAssistant } from "@/lib/ai-client";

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
      output: "ezhil.tech Portfolio Shell v1.5 (Firebase Spark + Firestore CMS) initialized.\nType 'help' to see available commands.",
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
        const tag = res.source === "gemini" ? "[Gemini AI]" : "[Portfolio Shell]";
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
        output = `Available commands:
  about           - Ezhilarasan M biography & background
  projects        - List all 7 curated flagship projects
  skills          - Primary technical capabilities
  certs           - List 8 verified major certifications
  education       - RIT CSE '28 study details & CGPA
  contact         - ezhil.tech emails, WhatsApp & socials
  ask <question>  - Ask AI assistant directly from shell
  clear           - Clear terminal screen
  exit            - Close terminal`;
        break;
      case "about":
        output =
          "Ezhilarasan M — B.E. CSE (2024–2028) at Ramco Institute of Technology & Full-Stack / Applied AI Engineer at ezhil.tech. Shipped live commercial platforms, AJ Solutions ExamSeat internship portal, and 1st Prize Medflix.";
        break;
      case "projects":
        output = `7 Flagship Projects:
  1. Alamaari Interiors   -> Next.js 16 + Firebase CMS (alamaari02.web.app)
  2. Medflix              -> 1st Prize Expo · React 19 + Gemini OCR + Razorpay
  3. Signify              -> Edge WASM MediaPipe (28.5 FPS) + Three.js 3D
  4. Annapoorna Mithai    -> React 19 + Shopify GraphQL + WhatsApp CRM
  5. FACES Analytics      -> NAAC/NBA RBAC + Gemini Flash + writeBatch
  6. ExamSeat             -> AJ Solutions Intern (React, Node, PostgreSQL, PDFKit)
  7. Crackers Falls       -> 110+ SKU Wholesale + Three.js + POS billing`;
        break;
      case "skills":
        output =
          "Languages: Java, TypeScript, Python, SQL, C/C++\nFrontend: Next.js 16, React 19, Tailwind CSS, Three.js, Framer Motion\nBackend & DB: Node/Express, Cloud Firestore, PostgreSQL, Shopify GraphQL\nAI & Cloud: Gemini Vision/Flash, MediaPipe WASM, Playwright QA";
        break;
      case "certs":
        output = `8 Major Verified Certifications:
  - AI/ML using Python (SWAYAM Plus / IITM Pravartak, 92%)
  - Programming In Java (NPTEL IIT Kharagpur, Elite Silver 83%)
  - DSA using Java (NPTEL IIT Kharagpur, Elite 78%)
  - SQL (Advanced) (HackerRank)
  - AWS GenAI Developer Prep (LinkedIn Learning)
  - Cloud Computing Foundations (Duke University)
  - Process Intelligence Rising Star (Celonis)
  - Full-Stack Development Internship (AJ Solutions)`;
        break;
      case "education":
        output =
          "B.E. Computer Science & Engineering · Ramco Institute of Technology (2024–2028) · CGPA 7.57 · 222+ LeetCode Solved · IEEE #102259844";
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
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-2.5 sm:p-4 bg-black/75 backdrop-blur-sm">
          <motion.div
            data-terminal="true"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.2 }}
            className={`w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d1117]/95 shadow-2xl transition-all duration-300 ${
              isFullscreen ? "h-[90dvh] max-w-6xl" : "max-w-3xl h-[80dvh] sm:h-[460px]"
            }`}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#161b22] px-4 py-2.5">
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
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button onClick={onClose} className="hover:text-white transition-colors cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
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

            <div className="sm:hidden flex items-center gap-1.5 px-3 py-1.5 border-t border-white/10 bg-[#161b22] overflow-x-auto no-scrollbar">
              {["help", "projects", "skills", "contact", "clear"].map((quickCmd) => (
                <button
                  key={quickCmd}
                  type="button"
                  onClick={() => void handleCommand(quickCmd)}
                  className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-violet-300 shrink-0"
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
