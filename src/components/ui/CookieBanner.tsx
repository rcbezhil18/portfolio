"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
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

  return (
    <aside
      data-cookie-banner="true"
      aria-label="Cookie and Privacy Consent"
      className="cookie-card"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
        <p className="text-xs sm:text-sm leading-snug min-w-0">
          Optional analytics use consent under India&apos;s DPDP Act.{" "}
          <Link href="/cookies" className="text-violet-300 underline hover:text-violet-200 whitespace-nowrap">
            Cookies
          </Link>{" "}
          ·{" "}
          <Link href="/privacy" className="text-violet-300 underline hover:text-violet-200 whitespace-nowrap">
            Privacy
          </Link>
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => saveChoice("accepted")}
            className="btn btn-sm btn-brass min-h-9 px-3 text-xs whitespace-nowrap"
          >
            Accept Analytics
          </button>
          <button
            type="button"
            onClick={() => saveChoice("rejected")}
            className="btn btn-sm min-h-9 px-3 text-xs whitespace-nowrap"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => (status ? setIsOpen(false) : saveChoice("rejected"))}
            aria-label="Close cookie banner with essential cookies only"
            className="icon-btn cookie-x"
          >
            <X aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
