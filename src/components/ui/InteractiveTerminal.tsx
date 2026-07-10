"use client";

import { useEffect, useState, useRef } from "react";
import { Terminal as TerminalIcon, X, Maximize2, Minimize2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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
      output: "Ezhilarasan M Portfolio Shell v1.0.0 initialized.\nType 'help' to see all available commands.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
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

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    let output = "";
    let isError = false;

    switch (trimmed) {
      case "help":
        output = `Available commands:
  about       - Get Ezhilarasan's short biography
  projects    - List all completed projects
  skills      - Show primary technical skills
  education   - View study history and aggregate score
  contact     - Display emails & socials
  clear       - Clear screen history
  gpa         - View current aggregate score
  exit        - Close the terminal window`;
        break;
      case "about":
        output = "Ezhilarasan M is a Computer Science Engineering student with a strong focus on networking, database systems, software development, and cybersecurity. He is currently studying at Ramco Institute of Technology (RIT RJPM).";
        break;
      case "projects":
        output = `Completed Projects:
  - Exam Seating Allocation System            [Tech: React, Node, MySQL]
  - Certificate Generator                  [Tech: React, Canvas API, Resend]
  - Client Management & Inventory System   [Tech: Next.js, SQL, Clerk]
  - Heart Disease Predictor (AI/ML)        [Tech: Python Flask, Scikit-Learn]

Type 'projects <name>' or view them directly on the Projects page for architecture diagrams!`;
        break;
      case "skills":
        output = "Languages: Java, SQL, HTML/CSS, Basic C/C++, Basic Python\nNetworking & Security: Computer Networks, Protocols, Cybersecurity, DBMS\nTools & Platforms: Git, GitHub, VS Code, Google Colab\nConcepts: Web Dev, Database Design, Data Structures, Algorithms, OS";
        break;
      case "education":
        output = "Pursuing Bachelor of Engineering in Computer Science and Engineering at Ramco Institute of Technology. Maintaining an aggregate score of 75% (2nd Year). Coursework: Data Structures, Computer Networks, Database Design.";
        break;
      case "gpa":
        output = "Current Aggregate: 75% (7.5 CGPA) - Ramco Institute of Technology (RIT RJPM)";
        break;
      case "contact":
        output = "Email: mu8754263278@gmail.com\nGitHub: https://github.com/rcbezhil18\nLinkedIn: https://linkedin.com/in/ezhilarasan--m\nLocation: Tamil Nadu, India";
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

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCommand(input);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            className={`flex flex-col border border-white/10 bg-[#030612]/95 shadow-2xl rounded-xl overflow-hidden transition-all duration-300 font-mono text-sm text-green-400 ${
              isFullscreen ? "w-full h-full" : "w-full max-w-2xl h-[450px]"
            }`}
          >
            {/* Terminal Title Bar */}
            <div className="flex items-center justify-between bg-slate-950 px-4 py-2.5 border-b border-white/5 select-none">
              <div className="flex items-center gap-2 text-white/50">
                <TerminalIcon className="w-4 h-4 text-green-400" />
                <span className="text-xs">ezhil@terminal:~</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="p-1 rounded text-white/40 hover:text-white hover:bg-white/5"
                >
                  {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={onClose}
                  className="p-1 rounded text-white/40 hover:text-red-400 hover:bg-red-950/20"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Terminal Body */}
            <div
              onClick={() => inputRef.current?.focus()}
              className="flex-1 p-4 overflow-y-auto space-y-3 cursor-text no-scrollbar"
            >
              {history.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  {item.command !== "system-init" && (
                    <div className="flex items-center gap-1.5 text-white/60">
                      <span>$</span>
                      <span>{item.command}</span>
                    </div>
                  )}
                  {item.output && (
                    <pre className={`whitespace-pre-wrap leading-relaxed border-none bg-transparent p-0 m-0 ${
                      item.isError ? "text-red-400" : "text-green-300"
                    }`}>
                      {item.output}
                    </pre>
                  )}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Terminal Input Footer */}
            <div className="flex items-center gap-2 bg-slate-950/60 px-4 py-2 border-t border-white/5">
              <span className="text-green-500 font-semibold">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type 'help' and press Enter..."
                className="flex-1 bg-transparent border-none outline-none text-green-400 font-mono caret-green-400"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
