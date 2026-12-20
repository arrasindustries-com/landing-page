import type { Theme } from "@/contexts/themeContextStore";
import type { Translations } from "@/lib/translations";

/**
 * Name of the action of the theme button: the theme it switches to. The
 * same words are the button's accessible name and the text of its row in
 * the mobile menu, so label and icon say the same thing.
 */
export function themeToggleLabel(theme: Theme, labels: Translations["header"]): string {
  return theme === "dark" ? labels.switchToLightTheme : labels.switchToDarkTheme;
}
