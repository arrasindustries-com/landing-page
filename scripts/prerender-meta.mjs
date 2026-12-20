// @ts-check
/**
 * Post-build script. Vite writes one index.html with empty placeholders;
 * this script turns it into one HTML file per route, each with its own
 * title, description, canonical, sharing tags, JSON-LD, preloads and a
 * noscript block, plus 404.html and sitemap.xml. It then checks the output.
 *
 * The route data comes from src/seo/routes.ts, the module the pages use in
 * the browser, loaded here through Vite so nothing is written twice.
 *
 * Usage: node scripts/prerender-meta.mjs [outputDir]   (default: dist)
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import {
  findForeignEmails,
  findInsecureUrls,
  findLongDashes,
  findRouteMismatches,
} from "./lib/checks.mjs";
import {
  appendToHead,
  insertStaticContent,
  removeMeta,
  replaceCanonical,
  replaceJsonLd,
  replaceLang,
  replaceMeta,
  replaceTitle,
} from "./lib/html.mjs";
import { fontFiles, routeModules } from "./lib/preload.mjs";
import { parseRouter } from "./lib/router.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = resolve(process.argv[2] ?? join(ROOT, "dist"));
const MANIFEST_DIR = join(DIST, ".vite");

/** Language of the prerendered files: the site's primary language. */
const LANGUAGE = "it";
const JSON_LD_ID = "ld-json-arras-static";
const ENTRY_KEY = "index.html";
const NOT_FOUND_PATH = "*";
/** Fonts of the first screen: the Latin subset of the two families. */
const PRELOADED_FONTS = ["archivo-latin-wdth-normal.woff2", "source-serif-4-latin-wght-normal.woff2"];
/** Plain-HTTP strings that are identifiers, not links. */
const ALLOWED_HTTP_PREFIXES = [
  "http://www.w3.org/", // XML namespaces (SVG, XLink, MathML)
  "http://www.sitemaps.org/schemas/", // sitemap namespace
  "http://localhost", // placeholder base the router uses to parse relative URLs
];
const PLACEHOLDER_ADDRESSES = ["nome@azienda.it", "name@company.com"];
const TEXT_EXTENSIONS = /\.(html|js|css|json|xml|txt|webmanifest)$/i;

/** @typedef {import("../src/seo/pageSeo").PageHead} PageHead */
/** @typedef {import("../src/seo/pageSeo").PageSeo} PageSeo */
/** @typedef {typeof import("../src/seo/routes")} RoutesModule */
/** @typedef {typeof import("../src/seo/pageSeo")} PageSeoModule */
/** @typedef {typeof import("../src/seo/routePaths")} RoutePathsModule */
/** @typedef {typeof import("../src/config/site")} SiteModule */
/** @typedef {typeof import("../src/config/navigation")} NavigationModule */
/** @typedef {typeof import("../src/lib/translations")} TranslationsModule */

/**
 * Loads the application's SEO modules (TypeScript, path aliases, JSON
 * imports) through Vite's server-side module loader.
 */
async function loadAppModules() {
  const vite = await createServer({
    root: ROOT,
    server: { middlewareMode: true, hmr: false, watch: null },
    appType: "custom",
    logLevel: "error",
  });
  try {
    const [routes, pageSeo, routePaths, site, navigation, copy] = await Promise.all([
      /** @type {Promise<RoutesModule>} */ (vite.ssrLoadModule("/src/seo/routes.ts")),
      /** @type {Promise<PageSeoModule>} */ (vite.ssrLoadModule("/src/seo/pageSeo.ts")),
      /** @type {Promise<RoutePathsModule>} */ (vite.ssrLoadModule("/src/seo/routePaths.ts")),
      /** @type {Promise<SiteModule>} */ (vite.ssrLoadModule("/src/config/site.ts")),
      /** @type {Promise<NavigationModule>} */ (vite.ssrLoadModule("/src/config/navigation.ts")),
      /** @type {Promise<TranslationsModule>} */ (vite.ssrLoadModule("/src/lib/translations.ts")),
    ]);
    return { routes, pageSeo, routePaths, site, navigation, copy };
  } finally {
    await vite.close();
  }
}

/**
 * Stops the build with every problem listed.
 * @param {string} title
 * @param {string[]} problems
 */
function failIf(title, problems) {
  if (problems.length === 0) return;
  console.error(`\nprerender-meta: ${title}\n${problems.map((line) => `  - ${line}`).join("\n")}`);
  process.exit(1);
}

/**
 * @param {string} dir
 * @returns {string[]}
 */
function listTextFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return listTextFiles(full);
    return TEXT_EXTENSIONS.test(entry.name) ? [full] : [];
  });
}

/**
 * Fills the head placeholders of the built index.html. The list of meta
 * tags is the one the browser hook uses (headMetaEntries in pageSeo.ts).
 * @param {string} html
 * @param {PageHead} head
 */
function applyHead(html, head) {
  let result = replaceLang(html, head.lang);
  result = replaceTitle(result, head.title);
  for (const { attribute, key, value } of pageSeo.headMetaEntries(head)) {
    const selector = `${attribute}="${key}"`;
    result = value === null ? removeMeta(result, selector) : replaceMeta(result, selector, value);
  }
  result = replaceCanonical(result, head.canonical);
  return replaceJsonLd(result, JSON_LD_ID, head.jsonLd);
}

/**
 * Preload tags for a route's own scripts and for the two text fonts.
 * @param {string[]} modules
 * @param {string[]} fonts
 */
function preloadTags(modules, fonts) {
  return [
    ...fonts.map(
      (file) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/${file}" />`,
    ),
    ...modules.map((file) => `<link rel="modulepreload" crossorigin href="/${file}" />`),
  ];
}

// ---------------------------------------------------------------------------
// Inputs
// ---------------------------------------------------------------------------

const { routes, pageSeo, routePaths, site, navigation, copy } = await loadAppModules();
const { SITE, SITE_ORIGIN } = site;
const environment = { origin: SITE_ORIGIN, preview: process.env.VERCEL_ENV === "preview" };

const routerEntries = parseRouter(readFileSync(join(ROOT, "src", "router.tsx"), "utf-8"));
const notFoundEntry = routerEntries.find((entry) => entry.path === NOT_FOUND_PATH);
const pageEntries = routerEntries.filter((entry) => entry.path !== NOT_FOUND_PATH);
failIf("the router and the SEO route list disagree:", [
  ...findRouteMismatches(
    pageEntries.map((entry) => entry.path),
    routePaths.ROUTE_PATHS,
  ),
  ...(notFoundEntry ? [] : ['the router has no catch-all route (path="*")']),
]);

const base = readFileSync(join(DIST, "index.html"), "utf-8");
/** @type {import("./lib/preload.mjs").Manifest} */
const manifest = JSON.parse(readFileSync(join(MANIFEST_DIR, "manifest.json"), "utf-8"));
const fonts = fontFiles(manifest, PRELOADED_FONTS);
const fallbackCopy = routes.staticFallbackCopy[LANGUAGE];
/** Pages listed in the block shown without JavaScript: home, then the main menu. */
const staticLinks = [
  { name: fallbackCopy.home, href: "/" },
  ...navigation.MAIN_NAV_LINKS.map((link) => ({
    name: copy.translations[LANGUAGE].nav[link.label],
    href: link.to,
  })),
];

/**
 * Complete HTML of one page.
 * @param {PageSeo} seo
 * @param {string} source  Source file of the page component.
 */
function renderPage(seo, source) {
  const head = pageSeo.buildPageHead(seo, LANGUAGE, environment);
  const withHead = appendToHead(
    applyHead(base, head),
    preloadTags(routeModules(manifest, source, ENTRY_KEY), fonts),
  );
  return insertStaticContent(withHead, {
    heading: seo.heading,
    description: seo.description,
    notice: fallbackCopy.notice,
    navLabel: fallbackCopy.navLabel,
    links: staticLinks,
    email: SITE.email,
    phoneDisplay: SITE.phoneDisplay,
    phoneHref: SITE.phoneE164,
  });
}

// ---------------------------------------------------------------------------
// One HTML file per route, then 404.html
// ---------------------------------------------------------------------------

const pages = routePaths.ROUTE_PATHS.flatMap((path) =>
  pageEntries.filter((entry) => entry.path === path),
).map((entry) => ({
  ...entry,
  seo: routes.ROUTE_SEO[/** @type {import("../src/seo/routePaths").RoutePath} */ (entry.path)](LANGUAGE),
}));

for (const page of pages) {
  const file =
    page.path === "/" ? join(DIST, "index.html") : join(DIST, page.path.slice(1), "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, renderPage(page.seo, page.source));
  console.log(`  wrote ${relative(DIST, file)}`);
}

if (notFoundEntry) {
  // Served by the host with status 404 for any address that matches no file.
  // The path is unknown at build time, so the page declares no canonical.
  writeFileSync(
    join(DIST, "404.html"),
    renderPage(routes.notFoundSeo("/404")(LANGUAGE), notFoundEntry.source),
  );
  console.log("  wrote 404.html");
}

// The manifest has served its purpose and must not be deployed.
rmSync(MANIFEST_DIR, { recursive: true, force: true });

// ---------------------------------------------------------------------------
// sitemap.xml, from the same route list. No lastmod: a build date on every
// URL would say nothing about when a page changed.
// ---------------------------------------------------------------------------

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map((page) => `  <url><loc>${SITE_ORIGIN}${page.path}</loc></url>`),
  "</urlset>",
  "",
].join("\n");
writeFileSync(join(DIST, "sitemap.xml"), sitemap);
console.log(`  wrote sitemap.xml (${pages.length} URLs)`);

// ---------------------------------------------------------------------------
// Checks on the output
// ---------------------------------------------------------------------------

const referencedFiles = [
  SITE.logoPath,
  ...pages.map((page) => pageSeo.ogImagePathFor(page.path)),
];
failIf(
  'files referenced in meta tags are missing from the output (sharing cards: run "npm run og"):',
  referencedFiles.filter((file) => !existsSync(join(DIST, file.replace(/^\//, "")))),
);

const ownDomain = SITE.email.split("@")[1] ?? "";
failIf("site.json:", ownDomain ? [] : [`"email" has no domain: ${SITE.email}`]);
const textFiles = listTextFiles(DIST).map((file) => ({
  name: relative(DIST, file),
  text: readFileSync(file, "utf-8"),
}));
/**
 * Runs a text check on every built file and prefixes each finding with the file.
 * @param {(text: string) => string[]} check
 */
const inBuiltText = (check) =>
  textFiles.flatMap((file) => check(file.text).map((found) => `${file.name}: ${found}`));

failIf(
  `email addresses outside @${ownDomain} in the built files:`,
  inBuiltText((text) => findForeignEmails(text, ownDomain, PLACEHOLDER_ADDRESSES)),
);
failIf("long dashes (U+2013, U+2014) in the built files:", inBuiltText(findLongDashes));
failIf(
  "plain-HTTP addresses in the built files:",
  inBuiltText((text) => findInsecureUrls(text, ALLOWED_HTTP_PREFIXES)),
);

console.log(`\nprerender-meta: ${pages.length} pages, 404.html and sitemap.xml written; checks passed.`);
