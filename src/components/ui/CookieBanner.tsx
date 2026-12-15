"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, ShieldCheck, X } from "lucide-react";
import { enableConsentAnalytics } from "@/lib/firebase";

export type CookieConsentStatus = "accepted" | "rejected" | null;
const CONSENT_KEY = "ezhil-cookie-consent";

export function getStoredCookieConsent(): CookieConsentStatus {
  if (typeof window === "undefined") return null;
  try {
    const val = window.localStorage.getItem(CONSENT_KEY);
    return val === "accepted" || val === "rejected" ? val : null;
  } catch {
    return null;
  }
}

export default function CookieBanner() {
  const [status, setStatus] = useState<CookieConsentStatus>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const existing = getStoredCookieConsent();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStatus(existing);
    if (existing === "accepted") {
      void enableConsentAnalytics();
    } else if (!existing) {
      setIsOpen(true);
    }

    const onOpenSettings = () => setIsOpen(true);
    window.addEventListener("ezhil:open-cookie-settings", onOpenSettings);
    return () => window.removeEventListener("ezhil:open-cookie-settings", onOpenSettings);
  }, []);

  const saveChoice = (choice: "accepted" | "rejected") => {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // ignore storage errors
    }
    setStatus(choice);
    setIsOpen(false);
    window.dispatchEvent(new CustomEvent("ezhil:cookie-consent-change", { detail: choice }));
    if (choice === "accepted") {
      void enableConsentAnalytics();
    }
  };

  if (!isOpen) return null;

  const isFloatingSettings = status !== null;

  return (
    <aside
      data-cookie-banner="true"
      aria-label="Cookie and Privacy Consent"
      className={
        isFloatingSettings
          ? "fixed bottom-20 md:bottom-24 left-3 sm:left-6 z-50 w-[calc(100vw-1.5rem)] sm:max-w-md rounded-2xl border border-white/15 bg-slate-950/95 backdrop-blur-xl p-4 shadow-2xl space-y-3 print:hidden"
          : "relative z-30 w-full border-b border-white/10 bg-slate-950/95 backdrop-blur-xl px-3 sm:px-6 py-1.5 sm:py-2 shadow-lg print:hidden"
      }
    >
      <div
        className={
          isFloatingSettings
            ? "space-y-3"
            : "max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4"
        }
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="p-1 rounded-md bg-violet-600/20 border border-violet-500/30 text-violet-300 shrink-0 hidden sm:inline-flex">
            <Cookie className="w-3.5 h-3.5" />
          </span>
          <p className="text-[11px] sm:text-xs text-white/80 leading-snug font-light">
            Optional analytics use consent under India&apos;s DPDP Act.{" "}
            <Link href="/cookies" className="text-violet-300 underline hover:text-violet-200 whitespace-nowrap">
              Cookies
            </Link>{" "}
            ·{" "}
            <Link href="/privacy" className="text-violet-300 underline hover:text-violet-200 whitespace-nowrap">
              Privacy
            </Link>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => saveChoice("accepted")}
            className="px-3 py-1.5 rounded-full bg-violet-600 hover:bg-violet-500 text-[11px] font-semibold text-white inline-flex items-center gap-1 transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-3 h-3" />
            Accept Analytics
          </button>
          <button
            type="button"
            onClick={() => saveChoice("rejected")}
            className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-[11px] font-semibold text-white transition-colors cursor-pointer"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => (status ? setIsOpen(false) : saveChoice("rejected"))}
            aria-label="Close cookie banner with essential cookies only"
            className="p-1.5 min-w-[32px] min-h-[32px] rounded-full text-white/75 hover:text-white hover:bg-white/10 inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
