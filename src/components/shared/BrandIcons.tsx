"use client";

import React from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Briefcase,
  Certificate,
  ChatCircleText,
  Check,
  Code,
  Command,
  Copy,
  Cpu,
  DownloadSimple,
  EnvelopeSimple,
  Eye,
  EyeSlash,
  FileText,
  FolderOpen,
  GithubLogo,
  Globe,
  House,
  LinkedinLogo,
  List,
  LockKey,
  MagnifyingGlass,
  Moon,
  PaperPlaneTilt,
  Phone,
  Plus,
  ShieldCheck,
  SignOut,
  Sparkle,
  Sun,
  TerminalWindow,
  Trash,
  Trophy,
  UserCircle,
  WhatsappLogo,
  X,
  CaretDown,
  CaretRight,
  CaretLeft,
  PencilSimple,
  Database,
  UploadSimple,
  Printer,
  WarningCircle,
} from "@phosphor-icons/react";

export const Icons = {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Briefcase,
  Certificate,
  ChatCircleText,
  Check,
  Code,
  Command,
  Copy,
  Cpu,
  DownloadSimple,
  EnvelopeSimple,
  Eye,
  EyeSlash,
  FileText,
  FolderOpen,
  GithubLogo,
  Globe,
  House,
  LinkedinLogo,
  List,
  LockKey,
  MagnifyingGlass,
  Moon,
  PaperPlaneTilt,
  Phone,
  Plus,
  ShieldCheck,
  SignOut,
  Sparkle,
  Sun,
  TerminalWindow,
  Trash,
  Trophy,
  UserCircle,
  WhatsappLogo,
  X,
  CaretDown,
  CaretRight,
  CaretLeft,
  PencilSimple,
  Database,
  UploadSimple,
  Printer,
  WarningCircle,
};

/**
 * Tactile Button-in-Button primary pill CTA with sliding trailing icon chip.
 */
export function ActionPill({
  children,
  icon,
  variant = "primary",
  className = "",
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  const isPrimary = variant === "primary";
  return (
    <span
      className={`group inline-flex items-center gap-3 rounded-full pl-5 pr-2 py-2 text-sm font-semibold transition-all duration-300 ${
        isPrimary
          ? "bg-[var(--accent-btn)] text-[var(--accent-btn-text)] hover:bg-[var(--accent-btn-hover)] shadow-[0_8px_24px_-6px_rgba(37,99,235,0.48)]"
          : "bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:border-[var(--accent-primary)]"
      } ${className}`}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 ${
          isPrimary
            ? "bg-white/15 text-white"
            : "bg-[var(--accent-soft-bg)] text-[var(--accent-primary)]"
        }`}
      >
        {icon ?? <ArrowUpRight size={15} weight="bold" />}
      </span>
    </span>
  );
}
