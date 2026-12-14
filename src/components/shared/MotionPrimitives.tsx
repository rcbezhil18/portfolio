"use client";

import React, { useEffect } from "react";
import { MotionConfig, motion } from "framer-motion";
import { Icons } from "@/components/shared/BrandIcons";

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 14,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.52, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageSettle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function LightboxModal({
  imageUrl,
  title,
  subtitle,
  onClose,
}: {
  imageUrl: string | null;
  title?: string;
  subtitle?: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!imageUrl) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [imageUrl, onClose]);

  if (!imageUrl) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title || "Media preview lightbox"}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-scrim)] p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="atelier-panel max-h-[92dvh] w-full max-w-4xl overflow-hidden"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-5 py-3.5">
          <div className="min-w-0">
            {title && (
              <p className="truncate font-display text-sm font-medium text-[var(--text-primary)]">
                {title}
              </p>
            )}
            {subtitle && (
              <p className="truncate font-mono text-xs text-[var(--text-muted)]">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <Icons.X size={18} />
          </button>
        </div>
        <div className="flex max-h-[78dvh] items-center justify-center bg-[var(--bg-subtle)] p-4 sm:p-6">
          <img
            src={imageUrl}
            alt={title || "Enlarged preview"}
            className="max-h-[72dvh] w-auto max-w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] object-contain shadow-sm"
          />
        </div>
      </motion.div>
    </div>
  );
}
