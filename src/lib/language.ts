/** Pure helpers for choosing the site language; no browser access here. */
import type { Language } from "@/lib/translations";

/** Query parameter that opens the site in a given language. */
export const LANGUAGE_PARAM = "lang";
/** Language of every first visit and of the prerendered HTML. */
export const DEFAULT_LANGUAGE: Language = "it";

export function isLanguage(value: string | null): value is Language {
  return value === "it" || value === "en";
}

/**
 * Language for the first render: "?lang=en" or "?lang=it" in the URL wins,
 * so a link can open the site in a given language; then the saved choice;
 * then the default.
 *
 * @param search Query string of the page address, for example "?lang=en".
 * @param saved  Value kept from an earlier visit, or null.
 */
export function detectInitialLanguage(search: string, saved: string | null): Language {
  const fromUrl = new URLSearchParams(search).get(LANGUAGE_PARAM);
  if (isLanguage(fromUrl)) return fromUrl;
  return isLanguage(saved) ? saved : DEFAULT_LANGUAGE;
}

/**
 * The address without its language parameter, or null when it has none.
 * Used once the visitor picks a language by hand: the parameter would
 * otherwise override that choice at the next reload.
 */
export function withoutLanguageParam(href: string): string | null {
  const url = new URL(href);
  if (!url.searchParams.has(LANGUAGE_PARAM)) return null;
  url.searchParams.delete(LANGUAGE_PARAM);
  return url.toString();
}
