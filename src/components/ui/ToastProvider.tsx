"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

export type ToastVariant = "success" | "error" | "info";

interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  showToast: (message: string, variant?: ToastVariant) => void;
}

const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, variant: ToastVariant = "info") => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev.slice(-3), { id, message, variant }]);
      setTimeout(() => {
        dismiss(id);
      }, 3800);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 right-3 sm:right-6 z-[9995] flex flex-col gap-2 max-w-[calc(100vw-24px)] sm:max-w-sm pointer-events-none"
        >
          {toasts.map((t) => {
            const Icon =
              t.variant === "success"
                ? CheckCircle2
                : t.variant === "error"
                ? AlertCircle
                : Info;
            const iconColor =
              t.variant === "success"
                ? "text-emerald-400"
                : t.variant === "error"
                ? "text-red-400"
                : "text-violet-400";
            const borderColor =
              t.variant === "success"
                ? "border-emerald-500/35"
                : t.variant === "error"
                ? "border-red-500/35"
                : "border-violet-500/35";

            return (
              <div
                key={t.id}
                role="status"
                className={`pointer-events-auto flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-950/90 border ${borderColor} text-white shadow-2xl backdrop-blur-md text-xs`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${iconColor}`} />
                <span className="flex-1 leading-snug">{t.message}</span>
                <button
                  type="button"
                  onClick={() => dismiss(t.id)}
                  aria-label="Dismiss notification"
                  className="p-1 text-white/50 hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </ToastContext.Provider>
  );
}
