// @ts-check
/**
 * Writes the sharing cards (Open Graph images), one per route, into
 * public/. Each card is set in the site's own typeface and colours and
 * carries the page's heading, so a shared link previews as the page it
 * leads to. Nothing on a card is typed here: the text comes from
 * src/seo/routes.ts, the colours from src/index.css, the logo and the
 * pictures from public/.
 *
 * The cards are committed files: run this after changing a heading, the
 * palette, the logo or the team portraits. The build fails if a card is
 * missing.
 *
 * Usage: node scripts/og-cards.mjs      (needs a local Chrome)
 */
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { createServer } from "vite";
import { readHexProperties } from "./lib/contrast.mjs";
import { escapeAttribute, escapeHtml } from "./lib/html.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = join(ROOT, "public");
/** Language of the cards: the one the prerendered pages are written in. */
const LANGUAGE = "it";
const FONT_FILE = "node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2";
const JPEG_QUALITY = 85;
/** Headings longer than this are set one size down. */
const LONG_HEADING = 58;
const MIME = { ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2" };

/** @typedef {typeof import("../src/seo/routes")} RoutesModule */
/** @typedef {typeof import("../src/seo/pageSeo")} PageSeoModule */
/** @typedef {typeof import("../src/seo/routePaths")} RoutePathsModule */
/** @typedef {typeof import("../src/config/site")} SiteModule */

/**
 * A local file as a data: URL, so the card page needs no server.
 * @param {string} file  Absolute path.
 */
function dataUrl(file) {
  const type = MIME[/** @type {keyof typeof MIME} */ (extname(file))];
  if (!type) throw new Error(`og-cards: no MIME type for ${file}`);
  return `data:${type};base64,${readFileSync(file).toString("base64")}`;
}

/**
 * HTML of one card.
 * @param {object} card
 * @param {string} card.heading   The page's h1.
 * @param {string} card.label     Name of the page, bottom right.
 * @param {string} card.host      Site host, bottom left.
 * @param {string[]} card.images  Data URLs of the pictures, if any.
 * @param {Record<string, string>} card.colors  Custom properties of index.css.
 * @param {{ width: number, height: number, logo: string, font: string }} card.assets
 */
function cardHtml({ heading, label, host, images, colors, assets }) {
  const withImages = images.length > 0;
  const headingSize = withImages ? 54 : heading.length > LONG_HEADING ? 60 : 68;
  const pictures = images
    .map((src) => `<img class="portrait" src="${escapeAttribute(src)}" alt="" />`)
    .join("");
  return `<!doctype html>
<html lang="${LANGUAGE}">
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: "Archivo Variable";
    src: url("${assets.font}") format("woff2-variations");
    font-weight: 100 900;
    font-stretch: 62% 125%;
  }
  * { box-sizing: border-box; margin: 0; }
  body {
    width: ${assets.width}px;
    height: ${assets.height}px;
    padding: 56px 64px 48px;
    display: flex;
    flex-direction: column;
    background: ${colors["page-bg"]};
    color: ${colors.text};
    font-family: "Archivo Variable", "Helvetica Neue", Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .rule { position: relative; border-top: 1px solid ${colors["border-strong"]}; }
  .rule::before {
    content: ""; position: absolute; left: 0; top: -1px;
    width: 8px; height: 8px; background: ${colors["accent-bright"]};
  }
  .logo { align-self: flex-start; height: 68px; width: auto; margin-top: 36px; }
  .middle { flex: 1; display: flex; align-items: flex-end; gap: 48px; padding-bottom: 44px; }
  h1 {
    flex: 1;
    font-size: ${headingSize}px;
    line-height: 1.06;
    font-weight: 600;
    font-stretch: 108%;
    letter-spacing: -0.02em;
    text-wrap: balance;
  }
  .portraits { display: flex; gap: 12px; }
  .portrait {
    width: 168px; height: 210px; object-fit: cover;
    filter: grayscale(1); border: 1px solid ${colors.border};
  }
  .foot {
    display: flex; justify-content: space-between; gap: 32px;
    border-top: 1px solid ${colors.border}; padding-top: 18px;
    font-size: 22px; font-weight: 500; color: ${colors["text-muted"]};
  }
  .foot span:first-child { color: ${colors.text}; }
</style>
</head>
<body>
  <div class="rule"></div>
  <img class="logo" src="${assets.logo}" alt="" />
  <div class="middle">
    <h1>${escapeHtml(heading)}</h1>
    ${withImages ? `<div class="portraits">${pictures}</div>` : ""}
  </div>
  <div class="foot"><span>${escapeHtml(host)}</span><span>${escapeHtml(label)}</span></div>
</body>
</html>`;
}

const vite = await createServer({
  root: ROOT,
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: "custom",
  logLevel: "error",
});
const [routes, pageSeo, routePaths, site] = await Promise.all([
  /** @type {Promise<RoutesModule>} */ (vite.ssrLoadModule("/src/seo/routes.ts")),
  /** @type {Promise<PageSeoModule>} */ (vite.ssrLoadModule("/src/seo/pageSeo.ts")),
  /** @type {Promise<RoutePathsModule>} */ (vite.ssrLoadModule("/src/seo/routePaths.ts")),
  /** @type {Promise<SiteModule>} */ (vite.ssrLoadModule("/src/config/site.ts")),
]).finally(() => vite.close());

const { SITE, SITE_HOST } = site;
const colors = readHexProperties(
  readFileSync(join(ROOT, "src", "index.css"), "utf-8"),
  ":root",
  "color-scheme: light",
);
const assets = {
  width: SITE.ogImageWidth,
  height: SITE.ogImageHeight,
  logo: dataUrl(join(PUBLIC, SITE.logos.light)),
  font: dataUrl(join(ROOT, FONT_FILE)),
};

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: assets.width, height: assets.height },
    deviceScaleFactor: 1,
  });
  for (const path of routePaths.ROUTE_PATHS) {
    const seo = routes.ROUTE_SEO[path](LANGUAGE);
    const file = join(PUBLIC, pageSeo.ogImagePathFor(path));
    mkdirSync(dirname(file), { recursive: true });
    await page.setContent(
      cardHtml({
        heading: seo.heading,
        label: pageSeo.pageName(seo.title),
        host: SITE_HOST,
        images: (seo.cardImages ?? []).map((image) => dataUrl(join(PUBLIC, image))),
        colors,
        assets,
      }),
      { waitUntil: "load" },
    );
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: file, type: "jpeg", quality: JPEG_QUALITY });
    console.log(`  wrote ${pageSeo.ogImagePathFor(path)}`);
  }
} finally {
  await browser.close();
}
