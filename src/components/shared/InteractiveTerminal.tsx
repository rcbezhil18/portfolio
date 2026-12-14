"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppRuntime } from "@/lib/viewport";
import { Icons } from "@/components/shared/BrandIcons";

interface TerminalEntry {
  id: number;
  command: string;
  output: string;
}

const VALID_OPEN_ROUTES = [
  "/",
  "/projects",
  "/skills",
  "/experience",
  "/certifications",
  "/resume",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
  "/admin",
];

export function InteractiveTerminal() {
  const router = useRouter();
  const { terminalOpen, setTerminalOpen, bundle, theme, toggleTheme } = useAppRuntime();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 1,
      command: "welcome",
      output: "ezhil.tech — interactive terminal. Type 'help' to list available commands.",
    },
  ]);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (terminalOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [history, terminalOpen]);

  if (!terminalOpen) return null;

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();

    if (lower === "clear") {
      setHistory([]);
      return;
    }

    if (lower === "exit" || lower === "quit") {
      setTerminalOpen(false);
      return;
    }

    let output = "";
    if (lower === "help") {
      output = [
        "Available commands:",
        "  whoami         Identity & engineering focus",
        "  projects       List flagship shipped projects",
        "  skills         Summarize core engineering stack",
        "  certs          Certification summary & top credentials",
        "  contact        Email, GitHub & WhatsApp (+91 87542 63278)",
        "  open <route>   Navigate (/projects, /skills, /experience, /certifications, /resume, /contact)",
        "  theme          Toggle warm-light / obsidian-dark mode",
        "  clear | exit   Clear screen or close terminal",
      ].join("\n");
    } else if (lower === "whoami") {
      output = `${bundle.profile.name} (${bundle.profile.programme} ${bundle.profile.department})\n${bundle.profile.institution} · Class of 2028 · ${bundle.profile.location}\nWebsite: ezhil.tech`;
    } else if (lower === "projects") {
      output = bundle.projects
        .slice(0, 7)
        .map((p, idx) => `0${idx + 1}. ${p.title} [${p.category}] -> ${p.liveUrl || p.githubUrl || p.id}`)
        .join("\n")
        .concat(`\n...total ${bundle.projects.length} builds -> open /projects`);
    } else if (lower === "skills") {
      output = bundle.skills
        .slice(0, 12)
        .map((s) => `${s.name} (${s.categoryLabel})`)
        .join(" · ");
    } else if (lower === "certs") {
      output = bundle.certifications
        .slice(0, 6)
        .map((c) => `- ${c.title} · ${c.issuer} (${c.period})`)
        .join("\n")
        .concat(`\n...total ${bundle.certifications.length} verified -> open /certifications`);
    } else if (lower === "contact") {
      output = `Email: ${bundle.profile.emailPrimary}\nPhone/WhatsApp: ${bundle.profile.phone}\nGitHub: ${bundle.profile.githubUrl}\nLinkedIn: ${bundle.profile.linkedinUrl}`;
    } else if (lower === "theme") {
      toggleTheme();
      output = `Switched theme from ${theme} to ${theme === "dark" ? "light" : "dark"}.`;
    } else if (lower.startsWith("open ")) {
      const target = cmd.slice(5).trim();
      if (VALID_OPEN_ROUTES.includes(target)) {
        setTerminalOpen(false);
        router.push(target);
        return;
      }
      output = `Unknown route '${target}'. Try: /projects, /skills, /experience, /certifications, /resume, /contact`;
    } else {
      output = `Command not found: '${cmd}'. Type 'help' for valid commands.`;
    }

    setHistory((prev) => [...prev, { id: prev.length + 1, command: cmd, output }]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive developer terminal"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[var(--bg-scrim)] p-3 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={() => setTerminalOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#0f1115] text-[#e7e5e0] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2 font-mono text-xs text-white/80">
            <Icons.TerminalWindow size={15} />
            <span>ezhil@ezhil.tech:~</span>
          </div>
          <button
            type="button"
            onClick={() => setTerminalOpen(false)}
            aria-label="Close terminal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-white/60 transition-colors hover:bg-white/10 hover:text-white"
          >
            <Icons.X size={16} />
          </button>
        </div>

        <div className="max-h-[55vh] min-h-[260px] space-y-3 overflow-y-auto p-4 font-mono text-xs leading-relaxed">
          {history.map((item) => (
            <div key={item.id} className="space-y-1">
              <div className="text-[#93c5fd]">
                <span className="text-white/45">$ </span>
                {item.command}
              </div>
              <pre className="whitespace-pre-wrap text-white/85">{item.output}</pre>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
            setInput("");
          }}
          className="flex items-center gap-2 border-t border-white/10 px-4 py-3 font-mono text-xs"
        >
          <span className="text-[#93c5fd]">$</span>
          <input
            type="text"
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'help', 'projects', 'certs', or 'open /resume'..."
            aria-label="Terminal command input"
            className="w-full bg-transparent text-white placeholder:text-white/40 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
