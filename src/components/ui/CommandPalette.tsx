"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, Terminal, Laptop, FileText, Sparkles, BookOpen, Mail, Award, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleTheme = () => {
    const root = document.documentElement;
    if (root.classList.contains("light-theme")) {
      root.classList.remove("light-theme");
    } else {
      root.classList.add("light-theme");
    }
    try {
      localStorage.setItem("ezhil-theme", root.classList.contains("light-theme") ? "light" : "dark");
    } catch {
      // Ignore storage failures
    }
    window.dispatchEvent(new Event("ezhil:theme-change"));
    onClose();
  };

  const options: CommandOption[] = [
    {
      title: "Go to Home",
      category: "Navigation",
      icon: Laptop,
      action: () => { router.push("/"); onClose(); }
    },
    {
      title: "Go to About",
      category: "Navigation",
      icon: Sparkles,
      action: () => { router.push("/about"); onClose(); }
    },
    {
      title: "Go to Projects",
      category: "Navigation",
      icon: Laptop,
      action: () => { router.push("/projects"); onClose(); }
    },
    {
      title: "Go to Skills",
      category: "Navigation",
      icon: Sparkles,
      action: () => { router.push("/skills"); onClose(); }
    },
    {
      title: "Go to Certifications",
      category: "Navigation",
      icon: Award,
      action: () => { router.push("/certifications"); onClose(); }
    },
    {
      title: "Go to Resume",
      category: "Navigation",
      icon: FileText,
      action: () => { router.push("/resume"); onClose(); }
    },
    {
      title: "Go to Blog",
      category: "Navigation",
      icon: BookOpen,
      action: () => { router.push("/blog"); onClose(); }
    },
    {
      title: "Go to Contact",
      category: "Navigation",
      icon: Mail,
      action: () => { router.push("/contact"); onClose(); }
    },
    {
      title: "Open Developer Terminal",
      category: "Utility",
      icon: Terminal,
      shortcut: "T",
      action: () => { onTerminalOpen(); onClose(); }
    },
    {
      title: "Toggle Light/Dark Theme",
      category: "Utility",
      icon: Sparkles,
      shortcut: "D",
      action: () => { toggleTheme(); }
    },
    {
      title: "Project: Alamaari Interiors CMS",
      category: "Projects",
      icon: Laptop,
      action: () => { router.push("/projects/alamaari-interiors"); onClose(); }
    },
    {
      title: "Project: Medflix (1st Prize AI Rx)",
      category: "Projects",
      icon: Laptop,
      action: () => { router.push("/projects/medflix"); onClose(); }
    },
    {
      title: "Project: Signify (Edge Vision AI)",
      category: "Projects",
      icon: Laptop,
      action: () => { router.push("/projects/signify"); onClose(); }
    },
    {
      title: "Project: Annapoorna Mithai D2C",
      category: "Projects",
      icon: Laptop,
      action: () => { router.push("/projects/annapoorna-mithai"); onClose(); }
    },
    {
      title: "Project: FACES Governance Portal",
      category: "Projects",
      icon: Laptop,
      action: () => { router.push("/projects/faces-analytics"); onClose(); }
    },
    {
      title: "Project: ExamSeat (AJ Internship)",
      category: "Projects",
      icon: Laptop,
      action: () => { router.push("/projects/examseat-internship"); onClose(); }
    },
    {
      title: "Project: Crackers Falls Store",
      category: "Projects",
      icon: Laptop,
      action: () => { router.push("/projects/crackers-falls"); onClose(); }
    },
    {
      title: "Go to Education Profile",
      category: "Navigation",
      icon: Award,
      action: () => { router.push("/education"); onClose(); }
    },
    {
      title: "Go to Visual Gallery",
      category: "Navigation",
      icon: Sparkles,
      action: () => { router.push("/gallery"); onClose(); }
    },
    {
      title: "Article: Real-Time Edge AI with MediaPipe WASM",
      category: "Articles",
      icon: BookOpen,
      action: () => { router.push("/blog/edge-computer-vision-with-mediapipe-wasm"); onClose(); }
    },
    {
      title: "Article: Hardening Static Next.js & Firestore Rules",
      category: "Articles",
      icon: BookOpen,
      action: () => { router.push("/blog/atomic-transactions-and-firestore-security-rules"); onClose(); }
    },
    {
      title: "Article: ExamSeat PostgreSQL & PDFKit Internship",
      category: "Articles",
      icon: BookOpen,
      action: () => { router.push("/blog/engineering-examseat-during-aj-solutions-internship"); onClose(); }
    },
    {
      title: "Article: Backend & System Design in Production",
      category: "Articles",
      icon: BookOpen,
      action: () => { router.push("/blog/backend-and-system-design-in-production"); onClose(); }
    },
    {
      title: "FAQ: Who is Ezhilarasan M (Ezhil)?",
      category: "FAQ",
      icon: Sparkles,
      action: () => { router.push("/#faq"); onClose(); }
    },
    {
      title: "Legal: Privacy Policy (India DPDP Act)",
      category: "Legal",
      icon: FileText,
      action: () => { router.push("/privacy"); onClose(); }
    },
    {
      title: "Legal: Terms & Conditions",
      category: "Legal",
      icon: FileText,
      action: () => { router.push("/terms"); onClose(); }
    },
    {
      title: "Legal: Cookie Policy & Consent",
      category: "Legal",
      icon: FileText,
      action: () => { router.push("/cookies"); onClose(); }
    },
    {
      title: "Legal: Freelance Refund Policy",
      category: "Legal",
      icon: FileText,
      action: () => { router.push("/refund-policy"); onClose(); }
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
          className="fixed inset-0 z-[60] flex items-start justify-center pt-12 sm:pt-24 px-3 sm:px-4 bg-black/65 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            ref={containerRef}
            className="w-full max-w-xl overflow-hidden rounded-xl border border-white/10 bg-slate-950/90 shadow-2xl backdrop-blur-xl"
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
            <div className="max-h-[350px] overflow-y-auto p-2 no-scrollbar">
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
                        <span className={`text-[10px] uppercase px-1.5 py-0.5 rounded tracking-wider ${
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
            <div className="hidden sm:flex border-t border-white/5 bg-slate-900/40 px-4 py-2 items-center justify-between text-[11px] text-white/70">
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
