"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type ThemeMode = "light" | "dark";

type ThemeContextValue = {
  theme: ThemeMode;
  isLight: boolean;
  setTheme: (theme: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const themeTokens: Record<ThemeMode, Record<string, string>> = {
  light: {
    "--background": "#f8f6f0",
    "--foreground": "#191320",
    "--muted": "#f1ede4",
    "--muted-foreground": "#69636d",
    "--border": "#ded5c5",
    "--primary": "#5b2677",
    "--primary-strong": "#43165f",
    "--primary-soft": "#efe4f5",
    "--gold": "#d7a84f",
    "--gold-strong": "#8b641d",
    "--gold-soft": "#fbefd0",
    "--accent": "#b92735",
    "--accent-soft": "#f8e2e4",
    "--accent-soft-strong": "#f0c9cd",
    "--ring": "#d8b761",
    "--surface": "#fffdf7",
    "--ink-soft": "#2b2430",
    "--ambient-primary": "rgba(91, 38, 119, 0.09)",
  },
  dark: {
    "--background": "#0f0b15",
    "--foreground": "#f8f3ff",
    "--muted": "#1d1727",
    "--muted-foreground": "#b9afc4",
    "--border": "#362b43",
    "--primary": "#8f49b5",
    "--primary-strong": "#b874d9",
    "--primary-soft": "#2b1937",
    "--gold": "#d7a84f",
    "--gold-strong": "#f0cf78",
    "--gold-soft": "#332516",
    "--accent": "#e05763",
    "--accent-soft": "#351b22",
    "--accent-soft-strong": "#4b222d",
    "--ring": "#d8b761",
    "--surface": "#17121f",
    "--ink-soft": "#120d19",
    "--ambient-primary": "rgba(143, 73, 181, 0.16)",
  },
};

function applyTheme(nextTheme: ThemeMode) {
  const root = document.documentElement;
  root.dataset.theme = nextTheme;
  root.style.colorScheme = nextTheme;

  Object.entries(themeTokens[nextTheme]).forEach(([property, value]) => {
    root.style.setProperty(property, value);
  });
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const savedTheme = window.localStorage.getItem("vom-theme");
      const nextTheme =
        savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";

      applyTheme(nextTheme);
      setThemeState(nextTheme);
      setIsReady(true);
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    applyTheme(theme);
    if (isReady) {
      window.localStorage.setItem("vom-theme", theme);
    }
  }, [isReady, theme]);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    applyTheme(nextTheme);
    setThemeState(nextTheme);
    window.localStorage.setItem("vom-theme", nextTheme);
  }, []);

  const value = useMemo(
    () => ({
      theme,
      isLight: theme === "light",
      setTheme,
    }),
    [setTheme, theme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return value;
}
