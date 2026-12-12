"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import type { ThemeMode } from "@/types/portfolio";
import {
  sweepFrom,
  sweepPage,
  warmBand,
  type SweepLook,
} from "@/components/liquid-glass/glass-sweep";

/**
 * Exact theme-turn parameters extracted verbatim from liquidglass.onemorethink.dev's theme module:
 * - `look: "band"` (glowing cosine-palette light band instead of particle distortion wave)
 * - Exact gather/run/soft/dusk timings
 * - Exact per-theme cosine palettes (`dark` violet-rose dusk, `light` luminous azure-cyan)
 */
export const THEME_SWEEP_TURN = {
  look: "band" as SweepLook,
  gather: 620,
  hold: 1,
  strike: 1,
  snap: 440,
  release: 220,
  run: 2700,
  tight: 28,
  curve: 0.12,
  alpha: 1.1,
  brightness: 1.15,
  dim: 1.15,
  swell: 0.15,
  tones: 0,
  soft: 1.2,
  dusk: 0.09,
};

export const THEME_PALETTES: Record<
  ThemeMode,
  {
    a: [number, number, number];
    b: [number, number, number];
    c: [number, number, number];
    d: [number, number, number];
  }
> = {
  dark: {
    a: [0.6845, 0.4668, 0.5485],
    b: [0.3523, 0.3275, 0.4449],
    c: [0.5, 0.5, 0.5],
    d: [0.8777, 0.2144, 0.525],
  },
  light: {
    a: [0.2145, 0.5587, 0.8347],
    b: [0.258, 0.2285, 0.173],
    c: [0.5, 0.5, 0.5],
    d: [0.3511, 0.9302, 0.6401],
  },
};

interface ThemeContextValue {
  theme: ThemeMode;
  mounted: boolean;
  toggleTheme: (control?: HTMLElement | null) => void;
  setTheme: (next: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = "ck-portfolio-theme";

function applyThemeToDom(mode: ThemeMode): void {
  const root = document.documentElement;
  root.setAttribute("data-theme", mode);
  if (mode === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  root.style.colorScheme = mode;
}

/**
 * Finishes any in-flight CSS transitions right after the theme flips so the
 * View Transition snapshot captures crisp final theme colours behind the band.
 */
function finishPendingCssTransitions(): void {
  if (typeof ResizeObserver === "undefined") return;
  const ro = new ResizeObserver(() => {
    ro.disconnect();
    for (const anim of document.getAnimations()) {
      if (typeof CSSTransition !== "undefined" && anim instanceof CSSTransition) {
        anim.finish();
      }
    }
  });
  ro.observe(document.documentElement);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("light");
  const [mounted, setMounted] = useState(false);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    let resolved: ThemeMode = "light";

    if (stored === "light" || stored === "dark") {
      resolved = stored;
    } else if (document.documentElement.getAttribute("data-theme") === "dark") {
      resolved = "dark";
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      resolved = "dark";
    }

    setThemeState(resolved);
    applyThemeToDom(resolved);
    setMounted(true);

    // Pre-compile the theme sweep WebGL band shader on idle after initial load finishes
    const warmTimer = window.setTimeout(() => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(() => warmBand(), { timeout: 2000 });
      } else {
        warmBand();
      }
    }, 3200);

    return () => {
      window.clearTimeout(warmTimer);
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
    };
  }, []);

  const commitTheme = useCallback((next: ThemeMode) => {
    applyThemeToDom(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage quota errors
    }
    flushSync(() => {
      setThemeState(next);
    });
    finishPendingCssTransitions();
  }, []);

  const toggleTheme = useCallback(
    (control?: HTMLElement | null) => {
      const next: ThemeMode = theme === "dark" ? "light" : "dark";
      const change = () => commitTheme(next);

      // 1. Exact liquidglass.onemorethink.dev band sweep:
      //    `sweepFrom(control, "center")` supplies `{ at, keep, above }`,
      //    while `from: "top"`, `colors: null`, `look: "band"`, and `palette: THEME_PALETTES[next]`
      //    drive the luminous curving light band across the screen.
      if (control) {
        const { at, keep, above } = sweepFrom(control, "center");
        const played = sweepPage({
          at,
          keep,
          above,
          from: "top",
          colors: null,
          tune: {
            ...THEME_SWEEP_TURN,
            palette: THEME_PALETTES[next],
          },
          work: Promise.resolve(),
          change,
        });
        if (played) return;
      }

      // 2. Graceful fallback when WebGL2 or View Transitions are unavailable or reduced-motion is active
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const startViewTransition =
        typeof document.startViewTransition === "function"
          ? document.startViewTransition.bind(document)
          : null;

      if (startViewTransition && !prefersReducedMotion) {
        const rect = control?.getBoundingClientRect();
        const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 48;
        const y = rect ? rect.top + rect.height / 2 : 32;
        const r =
          Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
          ) + 24;

        const root = document.documentElement;
        root.style.setProperty("--vt-x", `${x}px`);
        root.style.setProperty("--vt-y", `${y}px`);
        root.style.setProperty("--vt-r", `${r}px`);
        root.classList.add("vt-circle-fallback");

        const vt = startViewTransition(() => {
          change();
        });
        vt.finished.finally(() => {
          root.classList.remove("vt-circle-fallback");
        });
        return;
      }

      document.documentElement.classList.add("theme-fade-fallback");
      change();
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
      fallbackTimerRef.current = window.setTimeout(() => {
        document.documentElement.classList.remove("theme-fade-fallback");
      }, 420);
    },
    [theme, commitTheme]
  );

  const setTheme = useCallback(
    (next: ThemeMode) => {
      if (next === theme) return;
      commitTheme(next);
    },
    [theme, commitTheme]
  );

  return (
    <ThemeContext.Provider value={{ theme, mounted, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
