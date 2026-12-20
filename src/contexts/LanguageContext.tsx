/* eslint-disable react-refresh/only-export-components */
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { detectInitialLanguage, withoutLanguageParam } from "../lib/language";
import { safeStorage } from "../lib/safeStorage";
import { LANGUAGE_STORAGE_KEY } from "../config/storageKeys";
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

/**
 * Drops "?lang=" from the address bar, keeping the router's history state.
 * Without this the parameter would win over the visitor's own choice at the
 * next reload.
 */
function clearLanguageParam(): void {
  const href = withoutLanguageParam(window.location.href);
  if (href !== null) window.history.replaceState(window.history.state, "", href);
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Italian is the default for every first visit (and for crawlers, so the
  // rendered page matches the prerendered Italian HTML).
  const [language, setLanguage] = useState<Language>(() =>
    detectInitialLanguage(window.location.search, safeStorage.get(LANGUAGE_STORAGE_KEY)),
  );

  // Save the preference and keep <html lang> in step on every page,
  // including those that do not call usePageSeo (e.g. the 404 page).
  useEffect(() => {
    safeStorage.set(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = useCallback(() => {
    clearLanguageParam();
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
