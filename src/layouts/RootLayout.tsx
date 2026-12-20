import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/useTheme";
import { StickyHeader } from "@/components/Mobile/StickyHeader";
import { keepsScroll, scrollToId } from "@/lib/utils";
import { Button } from "@/components/Button/Button";
import { RouteErrorBoundary } from "./RouteErrorBoundary";

/** Message shown when the page of the current route cannot be loaded. */
function RouteError({ language }: { language: string }) {
  const isItalian = language === "it";
  return (
    <section role="alert" className="mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-32">
      <h1 className="text-[2.1rem] leading-[1.12] md:text-[3.1rem] md:leading-[1.1]">
        {isItalian ? "Non siamo riusciti a caricare la pagina." : "We could not load this page."}
      </h1>
      <p className="mt-6 max-w-md text-[15px] leading-7 text-[var(--text-muted)]">
        {isItalian
          ? "Di solito dipende dalla connessione o da un aggiornamento del sito. Ricaricate la pagina per riprovare."
          : "This is usually a connection problem or a site update. Reload the page to try again."}
      </p>
      <Button type="button" className="mt-8" onClick={() => window.location.reload()}>
        {isItalian ? "Ricaricate la pagina" : "Reload the page"}
      </Button>
    </section>
  );
}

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
    } else if (!keepsScroll(location.state)) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash, location.key, location.state]);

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
        <RouteErrorBoundary
          key={location.pathname}
          fallback={<RouteError language={language} />}
        >
          <Outlet />
        </RouteErrorBoundary>
      </main>
    </div>
  );
}
