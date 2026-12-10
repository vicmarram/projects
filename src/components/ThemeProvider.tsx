"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";

/*
 * Day / night mode.
 *  - The choice lives in localStorage ("mode"); without one, the system preference decides.
 *  - The CSS in globals.css keys off `html.dark`, so the state is mirrored onto <html>.
 */

const STORAGE_KEY = "mode";
const listeners = new Set<() => void>();

function readStored(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

function getSnapshot() {
  const stored = readStored();
  return stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function saveMode(dark: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, dark ? "dark" : "light");
  } catch {
    /* private mode: the choice just isn't remembered */
  }
  listeners.forEach((l) => l());
}

interface Theme {
  dark: boolean;
  toggle: () => void;
}

const ThemeContext = createContext<Theme | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const dark = useSyncExternalStore(subscribe, getSnapshot, () => false);
  // the sun / moon only animates after a click, not when the page loads
  const [switched, setSwitched] = useState(false);

  // apply the saved mode without playing the day → night transitions on load
  useEffect(() => {
    const root = document.documentElement;
    let inner = 0;
    root.classList.add("no-anim");
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => root.classList.remove("no-anim"));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
      root.classList.remove("no-anim");
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    document.documentElement.classList.toggle("switched", switched);
  }, [switched]);

  const toggle = useCallback(() => {
    setSwitched(true);
    saveMode(!getSnapshot());
  }, []);

  const value = useMemo(() => ({ dark, toggle }), [dark, toggle]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error("useTheme must be used inside <ThemeProvider>");
  return theme;
}
