/** Copy of the page shown for an unknown address. */
import type { Language } from "@/lib/translations";

export interface NotFoundContent {
  seoTitle: string;
  title: string;
  text: string;
  home: string;
  goTo: string;
}

export const notFoundContent: Record<Language, NotFoundContent> = {
  it: {
    seoTitle: "Pagina non trovata | Arras Industries",
    title: "Questa pagina non esiste.",
    text: "L'indirizzo potrebbe essere sbagliato, oppure la pagina è stata spostata.",
    home: "Tornate alla home",
    goTo: "Oppure andate a:",
  },
  en: {
    seoTitle: "Page not found | Arras Industries",
    title: "This page doesn't exist.",
    text: "The address may be wrong, or the page has been moved.",
    home: "Back to the home page",
    goTo: "Or go to:",
  },
};
