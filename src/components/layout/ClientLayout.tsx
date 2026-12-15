"use client";

import { useEffect, useState } from "react";
import Cursor from "../ui/Cursor";
import FloatingDock from "../ui/FloatingDock";
import MobileNav from "../mobile/MobileNav";
import DesktopHeader from "./DesktopHeader";
import CommandPalette from "../ui/CommandPalette";
import InteractiveTerminal from "../ui/InteractiveTerminal";
import AiChatbot from "../ui/AiChatbot";
import ThreeBackground from "../ui/ThreeBackground";
import Preloader from "../ui/Preloader";
import NavigationProgress from "../ui/NavigationProgress";
import ScrollProgressBar from "../ui/ScrollProgressBar";
import BackToTopButton from "../ui/BackToTopButton";
import CookieBanner from "../ui/CookieBanner";
import NetworkStatusBanner from "../ui/NetworkStatusBanner";
import { ToastProvider } from "../ui/ToastProvider";
import Footer from "./Footer";
import { captureUtmFromUrl } from "@/lib/utm";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem("ezhil-theme") === "light") {
        document.documentElement.classList.add("light-theme");
      }
    } catch {
      // Storage unavailable
    }
    captureUtmFromUrl();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);

    // Ctrl+K to toggle search command palette
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key.toLowerCase() === "k" || e.code === "KeyK") && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, []);

  return (
    <ToastProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[10001] focus:px-4 focus:py-2 focus:rounded-full focus:bg-violet-600 focus:text-white focus:text-xs focus:font-semibold focus:shadow-xl"
      >
        Skip to content
      </a>

      <Preloader />
      <NavigationProgress />
      <ScrollProgressBar />
      <NetworkStatusBanner />

      <DesktopHeader
        onTerminalOpen={() => setIsTerminalOpen(true)}
        onPaletteOpen={() => setIsPaletteOpen(true)}
      />

      <MobileNav
        onTerminalOpen={() => setIsTerminalOpen(true)}
        onPaletteOpen={() => setIsPaletteOpen(true)}
      />

      {mounted && (
        <>
          <ThreeBackground />
          <Cursor />
          <CookieBanner />
        </>
      )}

      <main id="main-content" className="flex-grow w-full relative z-10 pb-2 md:pb-4">
        {children}
      </main>

      <Footer />

      {mounted && (
        <>
          <FloatingDock onTerminalOpen={() => setIsTerminalOpen(true)} />
          <BackToTopButton />
          <InteractiveTerminal
            isOpen={isTerminalOpen}
            onClose={() => setIsTerminalOpen(false)}
          />
          <CommandPalette
            isOpen={isPaletteOpen}
            onClose={() => setIsPaletteOpen(false)}
            onTerminalOpen={() => setIsTerminalOpen(true)}
          />
          <AiChatbot />
        </>
      )}
    </ToastProvider>
  );
}
