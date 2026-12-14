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
  type IconProps,
} from "@phosphor-icons/react";

function withRegularStroke(
  Component: React.ComponentType<IconProps>,
  displayName: string
): React.ComponentType<IconProps> {
  function RegularIcon(props: IconProps) {
    return <Component {...props} weight="regular" />;
  }
  RegularIcon.displayName = displayName;
  return RegularIcon;
}

export const Icons = {
  ArrowRight: withRegularStroke(ArrowRight, "ArrowRight"),
  ArrowUp: withRegularStroke(ArrowUp, "ArrowUp"),
  ArrowUpRight: withRegularStroke(ArrowUpRight, "ArrowUpRight"),
  Briefcase: withRegularStroke(Briefcase, "Briefcase"),
  Certificate: withRegularStroke(Certificate, "Certificate"),
  ChatCircleText: withRegularStroke(ChatCircleText, "ChatCircleText"),
  Check: withRegularStroke(Check, "Check"),
  Code: withRegularStroke(Code, "Code"),
  Command: withRegularStroke(Command, "Command"),
  Copy: withRegularStroke(Copy, "Copy"),
  Cpu: withRegularStroke(Cpu, "Cpu"),
  DownloadSimple: withRegularStroke(DownloadSimple, "DownloadSimple"),
  EnvelopeSimple: withRegularStroke(EnvelopeSimple, "EnvelopeSimple"),
  Eye: withRegularStroke(Eye, "Eye"),
  EyeSlash: withRegularStroke(EyeSlash, "EyeSlash"),
  FileText: withRegularStroke(FileText, "FileText"),
  FolderOpen: withRegularStroke(FolderOpen, "FolderOpen"),
  GithubLogo: withRegularStroke(GithubLogo, "GithubLogo"),
  Globe: withRegularStroke(Globe, "Globe"),
  House: withRegularStroke(House, "House"),
  LinkedinLogo: withRegularStroke(LinkedinLogo, "LinkedinLogo"),
  List: withRegularStroke(List, "List"),
  LockKey: withRegularStroke(LockKey, "LockKey"),
  MagnifyingGlass: withRegularStroke(MagnifyingGlass, "MagnifyingGlass"),
  Moon: withRegularStroke(Moon, "Moon"),
  PaperPlaneTilt: withRegularStroke(PaperPlaneTilt, "PaperPlaneTilt"),
  Phone: withRegularStroke(Phone, "Phone"),
  Plus: withRegularStroke(Plus, "Plus"),
  ShieldCheck: withRegularStroke(ShieldCheck, "ShieldCheck"),
  SignOut: withRegularStroke(SignOut, "SignOut"),
  Sparkle: withRegularStroke(Sparkle, "Sparkle"),
  Sun: withRegularStroke(Sun, "Sun"),
  TerminalWindow: withRegularStroke(TerminalWindow, "TerminalWindow"),
  Trash: withRegularStroke(Trash, "Trash"),
  Trophy: withRegularStroke(Trophy, "Trophy"),
  UserCircle: withRegularStroke(UserCircle, "UserCircle"),
  WhatsappLogo: withRegularStroke(WhatsappLogo, "WhatsappLogo"),
  X: withRegularStroke(X, "X"),
  CaretDown: withRegularStroke(CaretDown, "CaretDown"),
  CaretRight: withRegularStroke(CaretRight, "CaretRight"),
  CaretLeft: withRegularStroke(CaretLeft, "CaretLeft"),
  PencilSimple: withRegularStroke(PencilSimple, "PencilSimple"),
  Database: withRegularStroke(Database, "Database"),
  UploadSimple: withRegularStroke(UploadSimple, "UploadSimple"),
  Printer: withRegularStroke(Printer, "Printer"),
  WarningCircle: withRegularStroke(WarningCircle, "WarningCircle"),
};

/**
 * Crisp 8px-radius architectural action button rendered as an inline-flex span
 * so it composes cleanly inside Next.js <Link> elements without nested interactive controls.
 */
export function ActionButton({
  children,
  icon,
  variant = "primary",
  size = "md",
  className = "",
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: "primary" | "secondary" | "accent";
  size?: "sm" | "md";
  className?: string;
}) {
  const variantClass =
    variant === "accent"
      ? "bg-[#1D4ED8] text-white hover:bg-[#1E40AF] border border-transparent"
      : variant === "secondary"
      ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] hover:border-[var(--text-muted)]"
      : "bg-[var(--accent-btn)] text-[var(--accent-btn-text)] hover:bg-[var(--accent-btn-hover)] border border-transparent";

  const sizeClass =
    size === "sm"
      ? "min-h-[36px] px-3.5 py-1.5 text-xs gap-1.5"
      : "min-h-[44px] px-5 py-2.5 text-sm gap-2";

  return (
    <span
      className={`group inline-flex items-center justify-center rounded-lg font-medium transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${sizeClass} ${variantClass} ${className}`}
    >
      <span>{children}</span>
      {icon !== undefined ? (
        icon ? (
          <span
            aria-hidden="true"
            className="inline-flex shrink-0 items-center transition-transform duration-150 group-hover:translate-x-0.5"
          >
            {icon}
          </span>
        ) : null
      ) : (
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center transition-transform duration-150 group-hover:translate-x-0.5"
        >
          <ArrowRight size={size === "sm" ? 14 : 16} weight="regular" />
        </span>
      )}
    </span>
  );
}

/** Backwards-compatible alias for ActionButton */
export const ActionPill = ActionButton;
