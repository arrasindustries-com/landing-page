import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Language, Translations } from "@/lib/translations";
import type { Theme } from "@/contexts/themeContextStore";
import { themeToggleLabel } from "./themeLabel";

/**
 * Shared look of the small header controls. The ::before layer extends the
 * tap area to 44px without changing the visible 36px box; the 8px gap
 * between controls keeps the areas apart. Sizes are in px, not rem: the bar
 * has a fixed height, and with a larger default font size rem-sized controls
 * pushed the menu button off the screen.
 */
export const HEADER_CONTROL_CLASS =
  "relative inline-flex h-[36px] shrink-0 items-center justify-center border border-[var(--border)] text-[var(--text-muted)] transition-colors duration-150 before:absolute before:-inset-1 hover:border-[var(--border-strong)] hover:text-[var(--text)]";

/** Width of a square header control and size of the icon inside it. */
export const HEADER_CONTROL_SQUARE = "w-[36px]";
export const HEADER_ICON_CLASS = "h-[16px] w-[16px]";

/** Button that switches between the light and the dark theme. */
export function ThemeToggle({
  theme,
  onToggle,
  labels,
  className,
}: {
  theme: Theme;
  onToggle: () => void;
  labels: Translations["header"];
  className?: string;
}) {
  const label = themeToggleLabel(theme, labels);
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(HEADER_CONTROL_CLASS, HEADER_CONTROL_SQUARE, className)}
      title={label}
      aria-label={label}
    >
      {theme === "dark" ? (
        <Sun aria-hidden className={HEADER_ICON_CLASS} />
      ) : (
        <Moon aria-hidden className={HEADER_ICON_CLASS} />
      )}
    </button>
  );
}

const ACTIVE_LANGUAGE_CLASS =
  "text-[var(--text)] underline decoration-[var(--accent-bright)] decoration-2 underline-offset-4";

/**
 * Button that switches between Italian and English. It has no aria-label:
 * the accessible name starts with the visible "IT / EN" text (WCAG 2.5.3),
 * followed by the action, written in the language it switches to.
 */
export function LanguageToggle({
  language,
  onToggle,
  labels,
  className,
}: {
  language: Language;
  onToggle: () => void;
  labels: Translations["header"];
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(HEADER_CONTROL_CLASS, "gap-[4px] px-[8px] text-[13px] font-semibold", className)}
      title={labels.otherLanguage}
      lang={language === "it" ? "en" : "it"}
    >
      <span className={language === "it" ? ACTIVE_LANGUAGE_CLASS : undefined}>IT</span>
      <span aria-hidden className="text-[var(--text-soft)]">/</span>
      <span className={language === "en" ? ACTIVE_LANGUAGE_CLASS : undefined}>EN</span>
      <span className="sr-only">, {labels.otherLanguage}</span>
    </button>
  );
}
