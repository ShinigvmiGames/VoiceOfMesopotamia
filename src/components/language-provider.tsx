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

export type LanguageCode = "de" | "en";

type LanguageContextValue = {
  language: LanguageCode;
  isEnglish: boolean;
  setLanguage: (language: LanguageCode) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function applyLanguage(nextLanguage: LanguageCode) {
  document.documentElement.lang = nextLanguage;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>("de");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const savedLanguage = window.localStorage.getItem("vom-language");
      const nextLanguage =
        savedLanguage === "de" || savedLanguage === "en" ? savedLanguage : "de";

      applyLanguage(nextLanguage);
      setLanguageState(nextLanguage);
      setIsReady(true);
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    applyLanguage(language);
    if (isReady) {
      window.localStorage.setItem("vom-language", language);
    }
  }, [isReady, language]);

  const setLanguage = useCallback((nextLanguage: LanguageCode) => {
    applyLanguage(nextLanguage);
    setLanguageState(nextLanguage);
    window.localStorage.setItem("vom-language", nextLanguage);
  }, []);

  const value = useMemo(
    () => ({
      language,
      isEnglish: language === "en",
      setLanguage,
    }),
    [language, setLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return value;
}
