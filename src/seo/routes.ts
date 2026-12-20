/**
 * SEO builder of every route, for the build script that writes one HTML file
 * per route. Pages import their own builder from ./pages/ instead of this
 * table, so a page's bundle does not carry the copy of the other pages.
 */
import { gestionaliPage } from "@/content/gestionali";
import { sitiWebPage } from "@/content/siti-web";
import { web3Page } from "@/content/web3";
import type { Language } from "@/lib/translations";
import type { SeoBuilder } from "./pageSeo";
import { aboutSeo } from "./pages/about";
import { contactSeo } from "./pages/contact";
import { homeSeo } from "./pages/home";
import { portfolioSeo } from "./pages/portfolio";
import { serviceSeo } from "./pages/service";
import { supportSeo } from "./pages/support";
import type { RoutePath } from "./routePaths";

export { notFoundSeo } from "./pages/notFound";

/** One builder per path: adding a route without SEO data is a type error. */
export const ROUTE_SEO: Record<RoutePath, SeoBuilder> = {
  "/": homeSeo,
  "/gestionali": serviceSeo(gestionaliPage),
  "/siti-web": serviceSeo(sitiWebPage),
  "/web3": serviceSeo(web3Page),
  "/portfolio": portfolioSeo,
  "/about": aboutSeo,
  "/contatti": contactSeo,
  "/support": supportSeo,
};

/** Text of the block shown when JavaScript is off, written at build time. */
export const staticFallbackCopy: Record<
  Language,
  { notice: string; navLabel: string; home: string }
> = {
  it: {
    home: "Home",
    notice: "Per vedere la pagina completa attivate JavaScript nel browser.",
    navLabel: "Pagine del sito",
  },
  en: {
    home: "Home",
    notice: "To see the full page, turn on JavaScript in your browser.",
    navLabel: "Pages of the site",
  },
};
