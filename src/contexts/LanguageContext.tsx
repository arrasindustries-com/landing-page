/* eslint-disable react-refresh/only-export-components */
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { safeStorage } from "../lib/safeStorage";
import type { Language } from "../lib/translations";
import { translations } from "../lib/translations";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (typeof translations)[Language];
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

function detectInitialLanguage(): Language {
  if (typeof window === "undefined") return "it";

  // Italian is the default for every first visit (and for crawlers, so the
  // rendered page matches the prerendered Italian HTML). English is shown
  // only after the visitor switches language; that choice is remembered.
  const saved = safeStorage.get("language");
  if (saved === "it" || saved === "en") return saved;

  return "it";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(detectInitialLanguage);

  // Save the preference and keep <html lang> in step on every page,
  // including those that do not call usePageSeo (e.g. the 404 page).
  useEffect(() => {
    safeStorage.set("language", language);
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === "en" ? "it" : "en"));
  }, []);

  const value = useMemo(
    () => ({ language, toggleLanguage, t: translations[language] }),
    [language, toggleLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
