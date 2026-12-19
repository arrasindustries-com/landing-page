import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/useTheme";
import { StickyHeader } from "@/components/Mobile/StickyHeader";
import { scrollToId } from "@/lib/utils";

export function RootLayout() {
  const { t, language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  // location.key changes on every navigation, also when a link points to the
  // current URL (for example "/#contatto" while already there), so the
  // scroll runs again in that case too.
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      requestAnimationFrame(() => scrollToId(id));
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash, location.key]);

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text)]">
      <a
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main")?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[var(--button-bg)] focus:px-4 focus:py-3 focus:text-[15px] focus:font-medium focus:text-[var(--button-text)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--focus)]"
      >
        {language === "it" ? "Vai al contenuto" : "Skip to content"}
      </a>
      <StickyHeader
        t={t}
        language={language}
        toggleLanguage={toggleLanguage}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <main id="main" tabIndex={-1} className="relative z-10 pt-[76px] outline-none">
        <Outlet />
      </main>
    </div>
  );
}
