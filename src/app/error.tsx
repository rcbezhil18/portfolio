"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import Btn from "@/components/motion/Btn";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Portfolio boundary error:", error);
  }, [error]);

  return (
    <div className="wrap page-top grid justify-items-start gap-6 pb-32">
      <h1 className="display d2">Something went wrong</h1>
      <p className="lede max-w-xl">This page hit an error while loading. Try it again, or go back to the home page.</p>
      <div className="flex flex-wrap gap-3">
        <Btn tone="brass" label="Try again" icon={<RotateCcw aria-hidden="true" />} onClick={() => reset()} />
        <Btn href="/" label="Home" />
      </div>
    </div>
  );
}
