import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/useTheme";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header/Header";
import { clearChunkReloadFlag } from "@/lib/chunkReload";
import { renewFailedPages } from "@/lib/lazyPage";
import type { FooterCtaChoice, LayoutOutletContext } from "./footerCta";
import { RouteError } from "./RouteError";
import { RouteErrorBoundary } from "./RouteErrorBoundary";
import { useRouteScroll } from "./useRouteScroll";

const MAIN_ID = "main";

/** The message of a page that failed, with its retry button. */
function renderRouteError(retry: () => void) {
  return <RouteError onRetry={retry} />;
}

/** Mounts only when the routed page has rendered, lazy chunk included. */
function RouteReady() {
  useEffect(clearChunkReloadFlag, []);
  return null;
}

/**
 * Shell of every page: skip link, header, <main> with the routed page, and
 * the footer as a sibling of <main> so it is exposed as a landmark.
 */
export function RootLayout() {
  const { t, language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  // Any move to another page, Back and Forward included, closes the menu and
  // releases the page behind it. The state is reset while rendering, so a
  // return to the page the menu was opened on does not bring it back.
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPathname, setMenuPathname] = useState(pathname);
  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setMenuOpen(false);
  }
  // The footer band chosen by a page, kept with the path it belongs to.
  const [ctaChoice, setCtaChoice] = useState<{ path: string; choice: FooterCtaChoice } | null>(
    null,
  );

  useRouteScroll(MAIN_ID);

  const setFooterCta = useCallback((path: string, choice: FooterCtaChoice) => {
    setCtaChoice({ path, choice });
  }, []);
  const outletContext = useMemo<LayoutOutletContext>(() => ({ setFooterCta }), [setFooterCta]);

  const pageChoice = ctaChoice?.path === pathname ? ctaChoice.choice : undefined;
  const footerCta = pageChoice === false ? null : pageChoice;

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text)]">
      <a
        href={`#${MAIN_ID}`}
        onClick={(event) => {
          event.preventDefault();
          document.getElementById(MAIN_ID)?.focus();
        }}
        className="ui sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[var(--button-bg)] focus:px-4 focus:py-3 focus:text-[var(--button-text)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--focus)]"
      >
        {t.common.skipToContent}
      </a>
      <Header
        t={t}
        language={language}
        toggleLanguage={toggleLanguage}
        theme={theme}
        toggleTheme={toggleTheme}
        menuOpen={menuOpen}
        onMenuOpenChange={setMenuOpen}
      />
      {/* min-h keeps the footer below the fold while a page chunk loads. */}
      <main
        id={MAIN_ID}
        tabIndex={-1}
        inert={menuOpen}
        className="relative min-h-screen pt-[var(--header-h)]"
      >
        <RouteErrorBoundary
          key={pathname}
          renderFallback={renderRouteError}
          onReset={renewFailedPages}
        >
          <Suspense fallback={null}>
            <Outlet context={outletContext} />
            <RouteReady />
          </Suspense>
        </RouteErrorBoundary>
      </main>
      <Footer cta={footerCta} inert={menuOpen} />
    </div>
  );
}
