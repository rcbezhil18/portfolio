"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { PortfolioBundle } from "@/types/portfolio";
import {
  PROFILE_SEED,
  PROJECTS_SEED,
  SKILLS_SEED,
  CERTIFICATIONS_SEED,
  EXPERIENCE_SEED,
  COMPETITIVE_METRICS_SEED,
} from "@/data/portfolio-seed";
import { fetchPortfolioBundle } from "@/lib/firestore-service";
import { enableConsentAnalytics } from "@/lib/firebase";

export type ViewportKind = "desktop" | "mobile";
export type ThemeMode = "dark" | "light";
export type CookieConsentState = "unset" | "accepted" | "essential";

interface AppRuntimeContextValue {
  viewport: ViewportKind;
  mounted: boolean;
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (next: ThemeMode) => void;
  cookieConsent: CookieConsentState;
  acceptAllCookies: () => void;
  acceptEssentialOnly: () => void;
  resetCookieConsent: () => void;
  bundle: PortfolioBundle;
  refreshBundle: () => Promise<void>;
  bundleLoading: boolean;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: React.Dispatch<React.SetStateAction<boolean>>;
  terminalOpen: boolean;
  setTerminalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const INITIAL_BUNDLE: PortfolioBundle = {
  profile: PROFILE_SEED,
  projects: PROJECTS_SEED,
  skills: SKILLS_SEED,
  certifications: CERTIFICATIONS_SEED,
  experience: EXPERIENCE_SEED,
  competitive: COMPETITIVE_METRICS_SEED,
  source: "seed",
};

const THEME_STORAGE_KEY = "ezhil-theme-mode";
const COOKIE_STORAGE_KEY = "ezhil-cookie-consent";

const AppRuntimeContext = createContext<AppRuntimeContextValue | null>(null);

const noopSubscribe = () => () => {};

function subscribeViewport(cb: () => void) {
  const media = window.matchMedia("(max-width: 1023px)");
  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", cb);
    return () => media.removeEventListener("change", cb);
  }
  return () => {};
}

function subscribeStorage(cb: () => void) {
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
}

export function ViewportProvider({ children }: { children: React.ReactNode }) {
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  const viewport = useSyncExternalStore<ViewportKind>(
    subscribeViewport,
    () => (window.matchMedia("(max-width: 1023px)").matches ? "mobile" : "desktop"),
    () => "desktop"
  );

  const [themeOverride, setThemeOverride] = useState<ThemeMode | null>(null);
  const storedTheme = useSyncExternalStore<ThemeMode>(
    subscribeStorage,
    () => {
      try {
        return localStorage.getItem(THEME_STORAGE_KEY) === "light" ? "light" : "dark";
      } catch {
        return "dark";
      }
    },
    () => "dark"
  );
  const theme = themeOverride ?? storedTheme;

  const [cookieOverride, setCookieOverride] = useState<CookieConsentState | null>(null);
  const storedCookie = useSyncExternalStore<CookieConsentState>(
    subscribeStorage,
    () => {
      try {
        const val = localStorage.getItem(COOKIE_STORAGE_KEY);
        if (val === "accepted" || val === "essential") return val;
        return "unset";
      } catch {
        return "unset";
      }
    },
    () => "unset"
  );
  const cookieConsent = cookieOverride ?? storedCookie;

  const [bundle, setBundle] = useState<PortfolioBundle>(INITIAL_BUNDLE);
  const [bundleLoading, setBundleLoading] = useState<boolean>(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeOverride(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore strict storage errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const acceptAllCookies = useCallback(() => {
    setCookieOverride("accepted");
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, "accepted");
    } catch {
      // Ignore storage errors
    }
    void enableConsentAnalytics();
  }, []);

  const acceptEssentialOnly = useCallback(() => {
    setCookieOverride("essential");
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, "essential");
    } catch {
      // Ignore storage errors
    }
  }, []);

  const resetCookieConsent = useCallback(() => {
    setCookieOverride("unset");
    try {
      localStorage.removeItem(COOKIE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const refreshBundle = useCallback(async () => {
    setBundleLoading(true);
    try {
      const live = await fetchPortfolioBundle();
      setBundle(live);
    } finally {
      setBundleLoading(false);
    }
  }, []);

  // Sync DOM root attributes strictly as external DOM effects
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("data-viewport", viewport);
  }, [viewport]);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("data-theme", theme);
    if (theme === "light") {
      html.classList.add("light-theme");
      html.classList.remove("dark");
    } else {
      html.classList.remove("light-theme");
      html.classList.add("dark");
    }
  }, [theme]);

  useEffect(() => {
    if (cookieConsent === "accepted") {
      void enableConsentAnalytics();
    }
  }, [cookieConsent]);

  // Async Firestore hydrate cleanly without sync setState
  useEffect(() => {
    let active = true;
    fetchPortfolioBundle().then((live) => {
      if (active) setBundle(live);
    });
    return () => {
      active = false;
    };
  }, []);

  // Global keyboard shortcuts: Ctrl/Cmd+K (Command Palette), ~ or Ctrl+` (Terminal), Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      const inInput =
        tag === "input" ||
        tag === "textarea" ||
        tag === "select" ||
        Boolean(target?.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
        return;
      }

      if (!inInput && (e.key === "~" || (e.ctrlKey && e.key === "`"))) {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
        return;
      }

      if (e.key === "Escape") {
        setCommandPaletteOpen(false);
        setTerminalOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const value = useMemo<AppRuntimeContextValue>(
    () => ({
      viewport,
      mounted,
      theme,
      toggleTheme,
      setTheme,
      cookieConsent,
      acceptAllCookies,
      acceptEssentialOnly,
      resetCookieConsent,
      bundle,
      refreshBundle,
      bundleLoading,
      commandPaletteOpen,
      setCommandPaletteOpen,
      terminalOpen,
      setTerminalOpen,
    }),
    [
      viewport,
      mounted,
      theme,
      toggleTheme,
      setTheme,
      cookieConsent,
      acceptAllCookies,
      acceptEssentialOnly,
      resetCookieConsent,
      bundle,
      refreshBundle,
      bundleLoading,
      commandPaletteOpen,
      terminalOpen,
    ]
  );

  return <AppRuntimeContext.Provider value={value}>{children}</AppRuntimeContext.Provider>;
}

export function useAppRuntime(): AppRuntimeContextValue {
  const ctx = useContext(AppRuntimeContext);
  if (!ctx) {
    throw new Error("useAppRuntime must be used inside ViewportProvider");
  }
  return ctx;
}
