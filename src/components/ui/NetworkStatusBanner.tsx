"use client";

import { useEffect, useState } from "react";
import { WifiOff, Wifi } from "lucide-react";

/**
 * Displays a concise non-intrusive status bar when connectivity drops or restores.
 */
export default function NetworkStatusBanner() {
  const [isOnline, setIsOnline] = useState(true);
  const [justRestored, setJustRestored] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsOnline(typeof navigator !== "undefined" ? navigator.onLine : true);

    const onOffline = () => {
      setIsOnline(false);
      setJustRestored(false);
    };
    const onOnline = () => {
      setIsOnline(true);
      setJustRestored(true);
      setTimeout(() => setJustRestored(false), 2600);
    };

    window.addEventListener("offline", onOffline);
    window.addEventListener("online", onOnline);
    return () => {
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("online", onOnline);
    };
  }, []);

  if (isOnline && !justRestored) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed top-14 md:top-3 left-1/2 -translate-x-1/2 z-[9990] px-3.5 py-1.5 rounded-full border bg-slate-950/90 backdrop-blur-md text-[11px] font-medium flex items-center gap-2 shadow-lg max-w-[92vw] ${
        isOnline
          ? "border-emerald-500/40 text-emerald-400"
          : "border-amber-500/40 text-amber-400"
      }`}
    >
      {isOnline ? (
        <>
          <Wifi className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Back online · Live Firestore &amp; AI connected</span>
        </>
      ) : (
        <>
          <WifiOff className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Offline mode · Showing cached portfolio data</span>
        </>
      )}
    </div>
  );
}
