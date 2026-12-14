"use client";

import { useEffect, useState } from "react";
import Cursor from "../ui/Cursor";
import FloatingDock from "../ui/FloatingDock";
import CommandPalette from "../ui/CommandPalette";
import InteractiveTerminal from "../ui/InteractiveTerminal";
import AiChatbot from "../ui/AiChatbot";
import ThreeBackground from "../ui/ThreeBackground";
import Footer from "./Footer";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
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

  if (!mounted) {
    // Avoid server layout mismatches by returning base children on SSR
    return <main className="flex-1 w-full">{children}</main>;
  }

  return (
    <>
      {/* 3D background */}
      <ThreeBackground />

      {/* Mouse Spotlights */}
      <Cursor />

      {/* Main Page Content */}
      <main className="flex-grow w-full relative z-10 pb-24">
        {children}
      </main>

      {/* Reusable Footer */}
      <Footer />

      {/* Floating Navigation Dock */}
      <FloatingDock onTerminalOpen={() => setIsTerminalOpen(true)} />

      {/* Interactive developer terminal overlay */}
      <InteractiveTerminal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />

      {/* Command Palette search portal */}
      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onTerminalOpen={() => setIsTerminalOpen(true)}
      />

      {/* Smart AI Bot */}
      <AiChatbot />
    </>
  );
}
