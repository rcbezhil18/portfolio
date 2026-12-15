import React from "react";
import { RotateCcw, SearchX } from "lucide-react";

export function EmptyState({
  title,
  description,
  actionLabel = "Reset Filters",
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="py-14 sm:py-20 px-4 text-center rounded-2xl border border-white/10 bg-slate-950/40 backdrop-blur-md flex flex-col items-center justify-center space-y-3">
      <div className="w-11 h-11 rounded-2xl bg-violet-600/15 border border-violet-500/25 flex items-center justify-center text-violet-400">
        <SearchX className="w-5 h-5" />
      </div>
      <div className="space-y-1 max-w-sm">
        <h3 className="text-sm sm:text-base font-bold text-white">{title}</h3>
        <p className="text-xs text-white/55 font-light leading-relaxed">{description}</p>
      </div>
      {onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-1 px-4 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          {actionLabel}
        </button>
      )}
    </div>
  );
}
