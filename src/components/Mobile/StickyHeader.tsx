import type { useLanguage } from "@/contexts/LanguageContext";
import { scrollToId } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation, Link, NavLink } from "react-router-dom";
import { Button } from "../Button/Button";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

/** Tailwind's "lg" breakpoint, from which the desktop navigation is shown. */
const DESKTOP_QUERY = "(min-width: 1024px)";

export function StickyHeader({
  t,
  language,
  toggleLanguage,
  theme,
  toggleTheme,
}: {
  t: ReturnType<typeof useLanguage>["t"];
  language: string;
  toggleLanguage: () => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";

  // A navigation closes the mobile menu, whatever started it (a menu link,
  // the browser's Back button, a link elsewhere on the page). The state is
  // reset while rendering, so the new page never paints with the menu open.
  const [menuPathname, setMenuPathname] = useState(location.pathname);
  if (menuPathname !== location.pathname) {
    setMenuPathname(location.pathname);
    setMobileOpen(false);
  }

  // The menu exists only below the desktop breakpoint: when the window grows
  // past it (rotation, resize) the menu closes and the scroll lock goes.
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mobile menu and returns focus to its toggle.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  // While the mobile menu is open the page behind it does not scroll.
  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const handleContactClick = (fromMobile = false) => {
    if (fromMobile) {
      setMobileOpen(false);
    }

    if (isHome) {
      if (fromMobile) {
        window.setTimeout(() => {
          scrollToId("contatto");
        }, 260);
        return;
      }

      scrollToId("contatto");
      return;
    }

    navigate("/#contatto");
  };

  const navLinks = [
    { to: "/gestionali", label: t.nav.management },
    { to: "/siti-web", label: t.nav.websites },
    { to: "/web3", label: t.nav.innovation },
    // Six links do not fit on one line below 1280 px: there the entry is in
    // the mobile menu, the home offers and the footer.
    { to: "/formazione", label: t.nav.training, wideOnly: true },
    { to: "/portfolio", label: t.nav.portfolio },
    { to: "/about", label: t.nav.about },
  ];
  const toLightThemeLabel =
    language === "it" ? "Passa al tema chiaro" : "Switch to light theme";
  const toDarkThemeLabel =
    language === "it" ? "Passa al tema scuro" : "Switch to dark theme";
  const switchLanguageLabel =
    language === "it" ? "Switch to English" : "Passa all'italiano";
  const menuLabel = language === "it"
    ? mobileOpen ? "Chiudi il menu" : "Apri il menu"
    : mobileOpen ? "Close menu" : "Open menu";
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    [
      "relative px-3 py-2 text-[15px] font-medium transition-colors duration-300",
      isActive
        ? "text-[var(--text)] after:absolute after:inset-x-3 after:-bottom-[1px] after:h-px after:bg-[var(--accent-bright)]"
        : "text-[var(--text-muted)] hover:text-[var(--text)]",
    ].join(" ");

  // The ::before layer extends the tap area to 44px without changing the
  // visible 36px box; the 8px gap between buttons keeps the areas apart.
  const iconBtn =
    "relative before:absolute before:-inset-1 inline-flex h-9 items-center justify-center gap-1.5 border border-[var(--border)] px-2.5 text-[var(--text-muted)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--text)]";

  const solid = scrolled || mobileOpen;

  return (
    <header
      className={[
        "fixed left-0 right-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        solid
          ? "border-[var(--border)] bg-[rgb(var(--page-bg-rgb)/0.82)] backdrop-blur-xl"
          : "border-transparent bg-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
        <Link
          to="/"
          className="flex items-center"
          aria-label="Arras Industries home"
          onClick={() => setMobileOpen(false)}
        >
          <img
            width={550}
            height={140}
            src={
              theme === "dark"
                ? "/images/arras_loghi/arras-logo-dark.svg"
                : "/images/arras_loghi/arras-logo-light.svg"
            }
            alt="Arras Industries"
            className="h-11 w-auto sm:h-12"
          />
        </Link>

        <nav
          aria-label={language === "it" ? "Principale" : "Main"}
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              className={(state) =>
                `${navLinkClass(state)}${"wideOnly" in link ? " hidden xl:block" : ""}`
              }
              to={link.to}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className={`${iconBtn} w-9 px-0`}
            title={theme === "dark" ? toLightThemeLabel : toDarkThemeLabel}
            aria-label={theme === "dark" ? toLightThemeLabel : toDarkThemeLabel}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {/* No aria-label: the accessible name starts with the visible
              "IT / EN" text (WCAG 2.5.3), followed by the action. */}
          <button
            type="button"
            onClick={toggleLanguage}
            className={`${iconBtn} text-[13px] font-semibold`}
            title={switchLanguageLabel}
            lang={language === "it" ? "en" : "it"}
          >
            <span className={language === "it" ? "text-[var(--text)] underline decoration-[var(--accent)] decoration-2 underline-offset-4" : ""}>IT</span>
            <span className="text-[var(--border-strong)]">/</span>
            <span className={language === "en" ? "text-[var(--text)] underline decoration-[var(--accent)] decoration-2 underline-offset-4" : ""}>EN</span>
            <span className="sr-only">, {switchLanguageLabel}</span>
          </button>

          <Button
            onClick={() => handleContactClick()}
            size="sm"
            className="ml-1 hidden sm:inline-flex"
          >
            {t.nav.letsTalk} <ArrowRight className="h-4 w-4" />
          </Button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className={`${iconBtn} w-9 px-0 lg:hidden`}
            aria-label={menuLabel}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label={language === "it" ? "Menu mobile" : "Mobile menu"}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-[var(--border)] lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col px-4 py-4 md:px-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    [
                      "flex items-baseline border-b border-[var(--border)] py-4 font-display text-2xl tracking-[var(--tk-display)] transition-colors duration-300",
                      isActive ? "text-[var(--text)]" : "text-[var(--text-muted)] hover:text-[var(--text)]",
                    ].join(" ")
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Button
                onClick={() => {
                  handleContactClick(true);
                }}
                className="mt-5 w-full"
              >
                {t.nav.letsTalk} <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
