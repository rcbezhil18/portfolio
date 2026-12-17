import React from "react";
import { RotateCcw } from "lucide-react";
import Btn from "@/components/motion/Btn";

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
    <div className="grid justify-items-start gap-4 border-y border-line py-16">
      <h3 className="display d3">{title}</h3>
      <p className="lede max-w-lg">{description}</p>
      {onAction && <Btn label={actionLabel} icon={<RotateCcw aria-hidden="true" />} onClick={onAction} />}
    </div>
  );
}
