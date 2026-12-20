import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { MAIN_NAV_LINKS } from "@/config/navigation";
import { SITE } from "@/config/site";
import { SiteLogo } from "@/components/SiteLogo";
import { buttonVariants } from "@/components/Button/Button";
import { cn } from "@/lib/utils";
import type { Language, Translations } from "@/lib/translations";
import type { Theme } from "@/contexts/themeContextStore";
import {
  HEADER_CONTROL_CLASS,
  HEADER_CONTROL_SQUARE,
  HEADER_ICON_CLASS,
  LanguageToggle,
  ThemeToggle,
} from "./HeaderControls";
import { themeToggleLabel } from "./themeLabel";
import { MobileMenu, type NavEntry } from "./MobileMenu";

/** Viewport width from which the full navigation replaces the menu. */
const DESKTOP_QUERY = "(min-width: 1024px)";

/** Props of the fixed site header. The layout owns the menu state. */
export interface HeaderProps {
  t: Translations;
  language: Language;
  toggleLanguage: () => void;
  theme: Theme;
  toggleTheme: () => void;
  menuOpen: boolean;
  onMenuOpenChange: (open: boolean) => void;
}

/** True once the page has been scrolled past the first few pixels. */
function useScrolled(): boolean {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return scrolled;
}

/**
 * Fixed header: logo, navigation, theme and language controls, and on small
 * screens a phone link and the menu toggle. Opaque, with a hairline once the
 * page is scrolled.
 */
export function Header({
  t,
  language,
  toggleLanguage,
  theme,
  toggleTheme,
  menuOpen,
  onMenuOpenChange,
}: HeaderProps) {
  const scrolled = useScrolled();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenu = () => onMenuOpenChange(false);

  // Escape closes the menu and returns focus to its toggle.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      onMenuOpenChange(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, onMenuOpenChange]);

  // While the menu is open the page behind it does not scroll.
  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  // The menu does not exist on wide screens: close it when the viewport
  // crosses the breakpoint (rotation, window resize).
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      if (query.matches) onMenuOpenChange(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [onMenuOpenChange]);

  const links: NavEntry[] = MAIN_NAV_LINKS.map((link) => ({
    to: link.to,
    label: t.nav[link.label],
  }));

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 border-b bg-[var(--page-bg)] transition-colors duration-150",
        scrolled || menuOpen ? "border-[var(--border)]" : "border-transparent",
      )}
    >
      {/* Gutter and gaps in px, like the controls: see HEADER_CONTROL_CLASS. */}
      <div className="mx-auto flex h-[var(--header-h)] max-w-7xl items-center justify-between gap-[12px] px-[16px] md:px-[24px]">
        <Link to="/" onClick={closeMenu} className="flex min-h-11 shrink-0 items-center" aria-label={t.header.home}>
          {/* Heights in px: see HEADER_CONTROL_CLASS. */}
          <SiteLogo className="h-[32px] min-[360px]:h-[40px] sm:h-[48px]" />
        </Link>

        <nav aria-label={t.header.mainNav} className="hidden items-center lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  "ui relative px-3 py-2 transition-colors duration-150",
                  isActive
                    ? "text-[var(--text)] after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-[var(--accent-bright)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-[8px]">
          <ThemeToggle
            theme={theme}
            onToggle={toggleTheme}
            labels={t.header}
            className="hidden sm:inline-flex"
          />
          <LanguageToggle language={language} onToggle={toggleLanguage} labels={t.header} />

          <Link
            to="/contatti"
            onClick={closeMenu}
            className={cn(
              buttonVariants({ size: "sm" }),
              "ml-1 hidden sm:inline-flex lg:hidden xl:inline-flex print:hidden",
            )}
          >
            {t.nav.shortCall} <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>

          <a
            href={`tel:${SITE.phoneE164}`}
            className={cn(HEADER_CONTROL_CLASS, HEADER_CONTROL_SQUARE, "lg:hidden")}
            aria-label={`${t.header.callUs}: ${SITE.phoneDisplay}`}
            title={t.header.callUs}
          >
            <Phone aria-hidden className={HEADER_ICON_CLASS} />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => onMenuOpenChange(!menuOpen)}
            className={cn(HEADER_CONTROL_CLASS, HEADER_CONTROL_SQUARE, "lg:hidden")}
            aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? (
              <X aria-hidden className={HEADER_ICON_CLASS} />
            ) : (
              <Menu aria-hidden className={HEADER_ICON_CLASS} />
            )}
          </button>
        </div>
      </div>

      <MobileMenu
        open={menuOpen}
        links={links}
        language={language}
        t={t}
        onNavigate={closeMenu}
        settings={
          <div className="ui flex min-h-14 items-center justify-between text-[var(--text)] sm:hidden">
            {/* Same words as the button's name: the row states the action. */}
            {themeToggleLabel(theme, t.header)}
            <ThemeToggle theme={theme} onToggle={toggleTheme} labels={t.header} />
          </div>
        }
      />
    </header>
  );
}
