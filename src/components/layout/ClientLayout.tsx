"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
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
import MobileDock from "./MobileDock";
import { captureUtmFromUrl } from "@/lib/utm";
import ChatButton from "../chat/ChatButton";
import type { OpenAiEventDetail } from "../chat/AiChatbot";

// Loaded the first time someone opens them.
const CommandPalette = dynamic(() => import("../ui/CommandPalette"), { ssr: false });
const InteractiveTerminal = dynamic(() => import("../ui/InteractiveTerminal"), { ssr: false });
/** Kept in state rather than in `dynamic`, which would hold its first appearance back for 0.3 s. */
const loadChat = () => import("../chat/AiChatbot");

type ChatView = Awaited<ReturnType<typeof loadChat>>["default"];

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [terminal, setTerminal] = useState<{ used: boolean; open: boolean }>({ used: false, open: false });
  const [palette, setPalette] = useState<{ used: boolean; open: boolean }>({ used: false, open: false });
  const [chat, setChat] = useState<{ View?: ChatView; first?: OpenAiEventDetail; open: boolean }>({ open: false });
  /** The button stays until the window is there to take over. */
  const openChat = useCallback((detail: OpenAiEventDetail = {}) => {
    loadChat().then(
      (m) => setChat((now) => ({ View: m.default, first: now.first ?? detail, open: true })),
      () => {
        // No connection just now; the button is still there to try again.
      }
    );
  }, []);
  const closeChat = useCallback(() => setChat((now) => ({ ...now, open: false })), []);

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
    // The assistant listens for questions itself once it has loaded; this wakes it and opens it.
    const onAsk = (e: Event) => openChat((e as CustomEvent<OpenAiEventDetail>).detail || {});
    // Fetched once the page has settled, so that the first tap opens it at once.
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const early = saving ? undefined : setTimeout(() => void loadChat(), 6000);
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("ezhil:open-ai", onAsk);
    return () => {
      clearTimeout(early);
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("ezhil:open-ai", onAsk);
    };
  }, [openChat]);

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

      <MobileDock />
      <CookieBanner />
      <ChatButton open={chat.open} onOpen={() => openChat()} onNear={() => void loadChat()} />
      {chat.View && <chat.View open={chat.open} onClose={closeChat} startWith={chat.first} />}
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
