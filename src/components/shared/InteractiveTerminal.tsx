"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppRuntime } from "@/lib/viewport";
import { Icons } from "@/components/shared/BrandIcons";

interface TerminalLine {
  id: number;
  kind: "cmd" | "out" | "err";
  text: string;
}

export function InteractiveTerminal() {
  const router = useRouter();
  const { terminalOpen, setTerminalOpen, bundle } = useAppRuntime();
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      kind: "out",
      text: "Ezhil.tech Workspace Terminal [Portfolio 2.0]. Type 'help' to inspect commands.",
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (terminalOpen) {
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [terminalOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  if (!terminalOpen) return null;

  const append = (kind: TerminalLine["kind"], text: string) => {
    setLines((prev) => [...prev, { id: Date.now() + Math.random(), kind, text }]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    append("cmd", `ezhil@ezhil.tech:~$ ${trimmed}`);
    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/);

    switch (cmd) {
      case "help":
        append(
          "out",
          "Commands: whoami | projects | skills | metrics | certs | contact | open <route> | clear | exit"
        );
        break;
      case "whoami":
        append(
          "out",
          `${bundle.profile.name} | ${bundle.profile.programme} | ${bundle.profile.institution} (CGPA ${bundle.profile.cgpa}) | ${bundle.profile.location}`
        );
        break;
      case "projects":
        append(
          "out",
          `Loaded ${bundle.projects.length} builds. Live highlights: ${bundle.projects
            .filter((p) => p.featured)
            .map((p) => p.id)
            .join(", ")}`
        );
        break;
      case "skills":
        append(
          "out",
          `Verified matrix spans ${bundle.skills.length} tools across 5 tracks (Languages, Frontend/3D, Backend/Cloud, Applied AI, Security/QA).`
        );
        break;
      case "metrics":
        append(
          "out",
          bundle.competitive
            .map((m) => `${m.platform}: ${m.headlineValue} ${m.headlineLabel} (${m.percentileOrBadge})`)
            .join(" | ")
        );
        break;
      case "certs":
        append(
          "out",
          `${bundle.certifications.length} credentials verified (NPTEL Elite, AWS, Oracle Cloud, Udemy, IIT Bombay, IEEE #${bundle.profile.ieeeMemberId}).`
        );
        break;
      case "contact":
        append(
          "out",
          `Email: ${bundle.profile.emailPrimary} | Mobile/WhatsApp: ${bundle.profile.phone} | GitHub: ${bundle.profile.githubUrl}`
        );
        break;
      case "open": {
        const route = args[0] ? (args[0].startsWith("/") ? args[0] : `/${args[0]}`) : "/";
        append("out", `Navigating to ${route}...`);
        setTerminalOpen(false);
        router.push(route);
        break;
      }
      case "clear":
        setLines([]);
        break;
      case "exit":
        setTerminalOpen(false);
        break;
      default:
        append("err", `Command not recognized: '${cmd}'. Try 'help'.`);
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-[105] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Developer interactive terminal"
      onClick={() => setTerminalOpen(false)}
    >
      <div
        className="arch-card arch-enter w-full max-w-2xl overflow-hidden shadow-[var(--shadow-float)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2.5">
          <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
            <Icons.TerminalWindow size={16} className="text-[var(--text-muted)]" />
            <span>ezhil.tech-shell</span>
          </div>
          <button
            type="button"
            onClick={() => setTerminalOpen(false)}
            aria-label="Close developer terminal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Icons.X size={15} />
          </button>
        </div>

        <div className="h-72 overflow-y-auto bg-[var(--bg-canvas)] p-4 font-mono text-xs leading-relaxed">
          {lines.map((line) => (
            <div
              key={line.id}
              className={`mb-2 break-words ${
                line.kind === "cmd"
                  ? "font-medium text-[var(--accent-link)]"
                  : line.kind === "err"
                  ? "text-[var(--status-error-text)]"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              {line.text}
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
          className="flex items-center gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs"
        >
          <span className="font-medium text-[var(--accent-link)]">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command (help, whoami, metrics, open /projects)"
            aria-label="Terminal command input"
            className="w-full bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
