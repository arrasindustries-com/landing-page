/**
 * Paths of the pages the site serves. The router, the sitemap and the
 * prerendered HTML files are all checked against this list at build time.
 */
export const ROUTE_PATHS = [
  "/",
  "/gestionali",
  "/siti-web",
  "/web3",
  "/portfolio",
  "/about",
  "/contatti",
  "/support",
] as const;

/** Path of a page that exists. */
export type RoutePath = (typeof ROUTE_PATHS)[number];
