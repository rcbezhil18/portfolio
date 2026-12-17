"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { MessageSquare } from "lucide-react";
import Preloader from "../ui/Preloader";
import ScrollProgressBar from "../ui/ScrollProgressBar";
import CookieBanner from "../ui/CookieBanner";
import NetworkStatusBanner from "../ui/NetworkStatusBanner";
import { ToastProvider } from "../ui/ToastProvider";
import Feel from "../motion/Feel";
import RouteStage from "../motion/RouteStage";
import SmoothScroll from "../motion/SmoothScroll";
import SiteHeader from "./SiteHeader";
import Footer from "./Footer";
import { captureUtmFromUrl } from "@/lib/utm";
import type { OpenAiEventDetail } from "../ui/AiChatbot";

// Loaded the first time someone opens them.
const CommandPalette = dynamic(() => import("../ui/CommandPalette"), { ssr: false });
const InteractiveTerminal = dynamic(() => import("../ui/InteractiveTerminal"), { ssr: false });
const AiChatbot = dynamic(() => import("../ui/AiChatbot"), { ssr: false });

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [terminal, setTerminal] = useState<{ used: boolean; open: boolean }>({ used: false, open: false });
  const [palette, setPalette] = useState<{ used: boolean; open: boolean }>({ used: false, open: false });
  const [chat, setChat] = useState<OpenAiEventDetail | null>(null);

  const openTerminal = () => setTerminal({ used: true, open: true });
  const openPalette = () => setPalette({ used: true, open: true });

  useEffect(() => {
    captureUtmFromUrl();
    const onKey = (e: KeyboardEvent) => {
      if ((e.key.toLowerCase() === "k" || e.code === "KeyK") && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setPalette((p) => ({ used: true, open: !p.open }));
      }
    };
    // The assistant listens for itself once it has loaded; this only wakes it.
    const onAsk = (e: Event) =>
      setChat((now) => now ?? ((e as CustomEvent<OpenAiEventDetail>).detail || {}));
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("ezhil:open-ai", onAsk);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("ezhil:open-ai", onAsk);
    };
  }, []);

  return (
    <ToastProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[10001] focus:rounded-full focus:bg-brass focus:px-5 focus:py-3 focus:font-semibold focus:text-black"
      >
        Skip to content
      </a>

      <Preloader />
      <RouteStage />
      <SmoothScroll />
      <ScrollProgressBar />
      <NetworkStatusBanner />

      <SiteHeader onTerminalOpen={openTerminal} onPaletteOpen={openPalette} />

      <main id="main-content" className="relative w-full flex-grow">
        {children}
      </main>

      <Footer />

      <CookieBanner />
      {chat ? (
        <AiChatbot startWith={chat} />
      ) : (
        <button
          type="button"
          data-floating-utility="true"
          aria-label="Open AI assistant chat"
          title="Ask the assistant"
          onClick={() => setChat({})}
          className="icon-btn chat-open"
        >
          <MessageSquare aria-hidden="true" />
        </button>
      )}
      {terminal.used && (
        <InteractiveTerminal isOpen={terminal.open} onClose={() => setTerminal({ used: true, open: false })} />
      )}
      {palette.used && (
        <CommandPalette
          isOpen={palette.open}
          onClose={() => setPalette({ used: true, open: false })}
          onTerminalOpen={openTerminal}
        />
      )}
      <Feel />
    </ToastProvider>
  );
}
