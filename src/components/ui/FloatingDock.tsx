"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
  MotionValue,
} from "framer-motion";
import {
  Home,
  User,
  FolderGit2,
  Cpu,
  Award,
  BookOpen,
  Mail,
  Terminal,
  FileText,
  Sun,
  Moon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DockItem {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  onClick?: () => void;
}

export default function FloatingDock({
  onTerminalOpen,
}: {
  onTerminalOpen: () => void;
}) {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(() =>
    typeof document !== "undefined" ? !document.documentElement.classList.contains("light-theme") : true
  );

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(!document.documentElement.classList.contains("light-theme"));
    };
    window.addEventListener("ezhil:theme-change", syncTheme);
    return () => window.removeEventListener("ezhil:theme-change", syncTheme);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    if (root.classList.contains("light-theme")) {
      root.classList.remove("light-theme");
    } else {
      root.classList.add("light-theme");
    }
    const nextIsDark = !root.classList.contains("light-theme");
    try {
      localStorage.setItem("ezhil-theme", nextIsDark ? "dark" : "light");
    } catch {
      // Ignore storage failures
    }
    setIsDark(nextIsDark);
    window.dispatchEvent(new Event("ezhil:theme-change"));
  };

  const items: DockItem[] = [
    { title: "Home", icon: Home, href: "/" },
    { title: "About", icon: User, href: "/about" },
    { title: "Projects", icon: FolderGit2, href: "/projects" },
    { title: "Skills", icon: Cpu, href: "/skills" },
    { title: "Certifications", icon: Award, href: "/certifications" },
    { title: "Blog", icon: BookOpen, href: "/blog" },
    { title: "Resume", icon: FileText, href: "/resume" },
    { title: "Contact", icon: Mail, href: "/contact" },
    { title: "Terminal", icon: Terminal, onClick: onTerminalOpen },
    {
      title: isDark ? "Light Mode" : "Dark Mode",
      icon: isDark ? Sun : Moon,
      onClick: toggleTheme,
    },
  ];

  const mouseX = useMotionValue(Infinity);

  return (
    <div data-floating-utility="true" className="hidden md:block fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-2rem)] print:hidden">
      <motion.div
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex h-14 sm:h-16 overflow-x-auto no-scrollbar items-end gap-2 sm:gap-4 rounded-2xl border border-white/10 bg-black/40 px-3 sm:px-4 pb-2.5 sm:pb-3 shadow-2xl backdrop-blur-md glass-panel"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.3 }}
      >
        {items.map((item, index) => (
          <DockIcon
            key={index}
            mouseX={mouseX}
            item={item}
            isActive={item.href ? pathname === item.href : false}
          />
        ))}
      </motion.div>
    </div>
  );
}

function DockIcon({
  mouseX,
  item,
  isActive,
}: {
  mouseX: MotionValue<number>;
  item: DockItem;
  isActive: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // Calculate dynamic width and height based on mouse hover distance
  const widthTransform = useTransform(distance, [-150, 0, 150], [40, 56, 40]);
  const heightTransform = useTransform(distance, [-150, 0, 150], [40, 56, 40]);

  const width = useSpring(widthTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });
  const height = useSpring(heightTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const Icon = item.icon;

  const content = (
    <motion.div
      ref={ref}
      style={{ width, height }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "relative flex shrink-0 items-center justify-center rounded-full text-white/70 hover:text-white transition-colors duration-200 cursor-pointer",
        isActive
          ? "bg-violet-600/35 text-violet-400 border border-violet-500/30"
          : "bg-white/5 hover:bg-white/10"
      )}
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 2, x: "-50%" }}
            className="absolute -top-10 left-1/2 px-2 py-1 rounded bg-black/80 border border-white/10 text-xs text-white font-medium whitespace-nowrap shadow-xl"
          >
            {item.title}
          </motion.div>
        )}
      </AnimatePresence>
      <Icon className="w-5 h-5" />
      {isActive && (
        <span className="absolute bottom-1 w-1 h-1 rounded-full bg-violet-400" />
      )}
    </motion.div>
  );

  if (item.href) {
    return (
      <Link href={item.href} aria-label={item.title} className="shrink-0">
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={item.onClick}
      aria-label={item.title}
      className="shrink-0 bg-transparent border-0 p-0"
    >
      {content}
    </button>
  );
}
