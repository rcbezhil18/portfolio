"use client";

import { useEffect, useState, useRef } from "react";
import { Search, Terminal, Laptop, FileText, Sparkles, Mail, Award, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navigateTo } from "@/components/motion/RouteStage";
import { toggleTheme as switchTheme } from "@/lib/theme";

interface CommandOption {
  title: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  shortcut?: string;
  action: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onTerminalOpen,
}: {
  isOpen: boolean;
  onClose: () => void;
  onTerminalOpen: () => void;
}) {
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleTheme = () => {
    onClose();
    switchTheme();
  };

  const options: CommandOption[] = [
    {
      title: "Go to Home",
      category: "Navigation",
      icon: Laptop,
      action: () => { navigateTo("/"); onClose(); },
    },
    {
      title: "Go to About",
      category: "Navigation",
      icon: Sparkles,
      action: () => { navigateTo("/about"); onClose(); },
    },
    {
      title: "Go to Projects",
      category: "Navigation",
      icon: Laptop,
      action: () => { navigateTo("/projects"); onClose(); },
    },
    {
      title: "Go to Design Work",
      category: "Navigation",
      icon: Sparkles,
      action: () => { navigateTo("/design"); onClose(); },
    },
    {
      title: "Go to Skills",
      category: "Navigation",
      icon: Sparkles,
      action: () => { navigateTo("/skills"); onClose(); },
    },
    {
      title: "Go to Certifications",
      category: "Navigation",
      icon: Award,
      action: () => { navigateTo("/certifications"); onClose(); },
    },
    {
      title: "Go to Resume",
      category: "Navigation",
      icon: FileText,
      action: () => { navigateTo("/resume"); onClose(); },
    },
    {
      title: "Go to Contact",
      category: "Navigation",
      icon: Mail,
      action: () => { navigateTo("/contact"); onClose(); },
    },
    {
      title: "Open the terminal",
      category: "Utility",
      icon: Terminal,
      shortcut: "T",
      action: () => { onTerminalOpen(); onClose(); },
    },
    {
      title: "Change light or dark theme",
      category: "Utility",
      icon: Sparkles,
      shortcut: "D",
      action: () => { toggleTheme(); }
    },
    {
      title: "Project: Alamaari Interiors",
      category: "Projects",
      icon: Laptop,
      action: () => { navigateTo("/projects/alamaari-interiors"); onClose(); },
    },
    {
      title: "Project: Medflix",
      category: "Projects",
      icon: Laptop,
      action: () => { navigateTo("/projects/medflix"); onClose(); },
    },
    {
      title: "Project: Signify",
      category: "Projects",
      icon: Laptop,
      action: () => { navigateTo("/projects/signify"); onClose(); },
    },
    {
      title: "Project: Annapoorna Mithai",
      category: "Projects",
      icon: Laptop,
      action: () => { navigateTo("/projects/annapoorna-mithai"); onClose(); },
    },
    {
      title: "Project: FACES",
      category: "Projects",
      icon: Laptop,
      action: () => { navigateTo("/projects/faces-analytics"); onClose(); },
    },
    {
      title: "Project: ExamSeat",
      category: "Projects",
      icon: Laptop,
      action: () => { navigateTo("/projects/examseat-internship"); onClose(); },
    },
    {
      title: "Project: Crackers Falls",
      category: "Projects",
      icon: Laptop,
      action: () => { navigateTo("/projects/crackers-falls"); onClose(); },
    },
    {
      title: "Go to Education",
      category: "Navigation",
      icon: Award,
      action: () => { navigateTo("/education"); onClose(); },
    },
    {
      title: "Go to Gallery",
      category: "Navigation",
      icon: Sparkles,
      action: () => { navigateTo("/gallery"); onClose(); },
    },
    {
      title: "FAQ: Who is Ezhilarasan M (Ezhil)?",
      category: "FAQ",
      icon: Sparkles,
      action: () => { navigateTo("/#faq"); onClose(); },
    },
    {
      title: "Legal: Privacy Policy",
      category: "Legal",
      icon: FileText,
      action: () => { navigateTo("/privacy"); onClose(); },
    },
    {
      title: "Legal: Terms & Conditions",
      category: "Legal",
      icon: FileText,
      action: () => { navigateTo("/terms"); onClose(); },
    },
    {
      title: "Legal: Cookie Policy",
      category: "Legal",
      icon: FileText,
      action: () => { navigateTo("/cookies"); onClose(); },
    },
    {
      title: "Legal: Refund Policy",
      category: "Legal",
      icon: FileText,
      action: () => { navigateTo("/refund-policy"); onClose(); },
    }
  ];

  // Filter options based on search query
  const filtered = options.filter((opt) =>
    opt.title.toLowerCase().includes(search.toLowerCase()) ||
    opt.category.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filtered.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          filtered[selectedIndex].action();
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, selectedIndex, filtered, onClose]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search site and commands"
          className="fixed inset-0 z-[60] flex items-start justify-center pt-12 sm:pt-24 px-3 sm:px-4 bg-[var(--scrim)]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            ref={containerRef}
            className="w-full max-w-xl overflow-hidden rounded-xl border border-white/10 bg-slate-950 shadow-2xl"
          >
            {/* Search Input bar */}
            <div className="flex items-center gap-2.5 sm:gap-3 border-b border-white/10 px-3.5 sm:px-4 py-2.5 sm:py-3">
              <Search className="w-4 h-4 sm:w-5 sm:h-5 text-white/40 shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder="Search pages, projects, actions..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSelectedIndex(0);
                }}
                className="flex-1 bg-transparent text-base sm:text-sm text-white placeholder-white/30 outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="p-1.5 rounded hover:bg-white/10 text-white/75 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* List options */}
            <div data-lenis-prevent className="max-h-[min(440px,60dvh)] overflow-y-auto p-2 no-scrollbar">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-white/40">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item, index) => {
                  const Icon = item.icon;
                  const isSelected = index === selectedIndex;
                  return (
                    <button
                      type="button"
                      key={index}
                      onClick={() => item.action()}
                      className={`w-full text-left flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? "bg-violet-600 text-white font-medium shadow-md shadow-violet-500/20"
                          : "text-white/80 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 ${isSelected ? "text-white" : "text-white/70"}`} />
                        <span>{item.title}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs uppercase px-1.5 py-0.5 rounded tracking-wider ${
                          isSelected ? "bg-violet-500/40 text-white" : "bg-white/10 text-white/75"
                        }`}>
                          {item.category}
                        </span>
                        {item.shortcut && (
                          <kbd className={`text-xs px-1.5 py-0.5 rounded font-mono ${
                            isSelected ? "bg-violet-500/40 text-white" : "bg-white/10 text-white/75"
                          }`}>
                            {item.shortcut}
                          </kbd>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer tips */}
            <div className="hidden sm:flex border-t border-white/5 bg-slate-900/40 px-4 py-2 items-center justify-between text-xs text-white/70">
              <div className="flex gap-3">
                <span>↑↓ to navigate</span>
                <span>↵ to select</span>
                <span>esc to close</span>
              </div>
              <div>
                <span>Ctrl + K</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
