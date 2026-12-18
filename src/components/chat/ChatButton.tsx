"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { visualOf } from "@/data/project-visuals";

const SEEN = "ezhil-chat-hello";

/** What the coder offers, depending on the page. */
export function offerFor(pathname: string) {
  const id = /^\/projects\/([\w-]+)/.exec(pathname)?.[1];
  const project = CURATED_PROJECTS.find((p) => p.id === id);
  if (project) return `Want to know how ${visualOf(project).name} works?`;
  if (pathname.startsWith("/resume")) return "Questions about his resume?";
  if (pathname.startsWith("/certifications")) return "Looking for a certificate?";
  if (pathname.startsWith("/skills")) return "Ask me about his skills.";
  return "Hi! Ask me about Ezhil.";
}

/** The coder looks out of a round window. Pointing at him makes him smile and wave. */
export default function ChatButton({ open, onOpen, onNear }: { open: boolean; onOpen: () => void; onNear: () => void }) {
  const pathname = usePathname() ?? "/";
  const [hello, setHello] = useState(false);

  // Once per visit he says hello by himself, and never while the cookie card is waiting.
  useEffect(() => {
    let hide: ReturnType<typeof setTimeout>;
    const show = setTimeout(() => {
      try {
        if (sessionStorage.getItem(SEEN) || !localStorage.getItem("ezhil-cookie-consent")) return;
        sessionStorage.setItem(SEEN, "1");
      } catch {
        return;
      }
      setHello(true);
      hide = setTimeout(() => setHello(false), 6000);
    }, 9000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  return (
    <button
      type="button"
      data-floating-utility="true"
      data-open={open || undefined}
      data-hello={(hello && !open) || undefined}
      aria-label="Open AI assistant chat"
      aria-expanded={open}
      tabIndex={open ? -1 : undefined}
      onClick={() => {
        setHello(false);
        onOpen();
      }}
      onPointerEnter={onNear}
      onFocus={onNear}
      className="chat-open"
    >
      <span className="host-say" aria-hidden="true">
        {offerFor(pathname)}
      </span>
      <span className="host-ring" aria-hidden="true" />
      <span className="host-port" aria-hidden="true">
        <i className="host-hand" />
        <i className="host-face" />
      </span>
    </button>
  );
}
