/**
 * The pages listed in menus, declared once: the header, the mobile menu, the
 * footer, the 404 page and the block shown without JavaScript all read this
 * list, so a new page is added to every one of them in a single place.
 */
import type { Translations } from "@/lib/translations";
import type { RoutePath } from "@/seo/routePaths";

export interface NavLink {
  to: RoutePath;
  /** Key of the label in `translations[language].nav`. */
  label: keyof Translations["nav"];
  /** Listed in the footer only, not in the main menu. */
  footerOnly?: boolean;
}

/** Every listed page, in menu order. */
export const NAV_LINKS: readonly NavLink[] = [
  { to: "/gestionali", label: "management" },
  { to: "/siti-web", label: "websites" },
  { to: "/web3", label: "blockchain" },
  { to: "/portfolio", label: "portfolio" },
  { to: "/about", label: "about" },
  { to: "/contatti", label: "contact" },
  { to: "/support", label: "support", footerOnly: true },
];

/** Pages of the main menu. */
export const MAIN_NAV_LINKS: readonly NavLink[] = NAV_LINKS.filter((link) => !link.footerOnly);
