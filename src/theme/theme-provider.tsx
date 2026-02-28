"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  DEFAULT_THEME,
  isTheme,
  STORAGE_THEME_KEY,
  type Theme,
} from "@/theme/theme";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getInitialTheme(): Theme {
  if (typeof window === "undefined") {
    return DEFAULT_THEME;
  }

  const stored = window.localStorage.getItem(STORAGE_THEME_KEY);
  if (stored && isTheme(stored)) {
    return stored;
  }

  return document.documentElement.classList.contains("dark")
    ? "dark"
    : DEFAULT_THEME;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const isFirstApply = useRef(true);

  useEffect(() => {
    const root = document.documentElement;

    if (!isFirstApply.current) {
      root.classList.add("theme-transition");
    }

    root.classList.toggle("dark", theme === "dark");
    root.setAttribute("data-theme", theme);
    window.localStorage.setItem(STORAGE_THEME_KEY, theme);

    isFirstApply.current = false;

    const timer = window.setTimeout(() => {
      root.classList.remove("theme-transition");
    }, 320);

    return () => {
      window.clearTimeout(timer);
    };
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((previous) => (previous === "light" ? "dark" : "light"));
  }, []);

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
}
