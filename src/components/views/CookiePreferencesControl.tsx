"use client";

import { useEffect, useState } from "react";
import { ShieldCheck, SlidersHorizontal } from "lucide-react";
import { enableConsentAnalytics } from "@/lib/firebase";
import { getStoredCookieConsent, type CookieConsentStatus } from "@/components/ui/CookieBanner";

export default function CookiePreferencesControl() {
  const [consent, setConsent] = useState<CookieConsentStatus>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConsent(getStoredCookieConsent());
    const onChange = () => setConsent(getStoredCookieConsent());
    window.addEventListener("ezhil:cookie-consent-change", onChange);
    return () => window.removeEventListener("ezhil:cookie-consent-change", onChange);
  }, []);

  const updateConsent = (next: "accepted" | "rejected") => {
    try {
      window.localStorage.setItem("ezhil-cookie-consent", next);
    } catch {
      // ignore storage errors
    }
    setConsent(next);
    window.dispatchEvent(new CustomEvent("ezhil:cookie-consent-change", { detail: next }));
    if (next === "accepted") {
      void enableConsentAnalytics();
    }
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl border border-white/10 bg-slate-950/50 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-white inline-flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-violet-400" />
          Current Analytics Preference:
        </span>
        <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-violet-300">
          {consent === "accepted"
            ? "Analytics Accepted"
            : consent === "rejected"
              ? "Essential Only"
              : "Not Set (Analytics Blocked)"}
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => updateConsent("accepted")}
          className="px-4 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          Accept Analytics
        </button>
        <button
          type="button"
          onClick={() => updateConsent("rejected")}
          className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
        >
          Reject Optional Analytics
        </button>
      </div>
    </div>
  );
}
