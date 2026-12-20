/**
 * Post-build script: injects per-route meta tags into static HTML files.
 *
 * Crawlers (Bing, Google) receive the built index.html for every route via
 * the SPA rewrite.  Without this script every URL returns identical <head>
 * content, which looks like duplicate content to Bing.
 *
 * This script copies dist/index.html once per route and patches <title>,
 * description, keywords, canonical, OG, Twitter, lang, and JSON-LD so each
 * URL has unique, correct SEO metadata *before* JavaScript executes.
 *
 * Vercel serves static files before applying rewrites, so
 * dist/gestionali/index.html is served when Bingbot visits /gestionali.
 * Client-side navigation still works normally (React Router handles it).
 */

import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { join, dirname, relative } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, "..", "dist");
// Shared with the app (src/config/site.ts) so origin, contacts, logo and
// navigation are declared once.
const CONFIG = JSON.parse(
  readFileSync(join(__dirname, "..", "src", "config", "site.json"), "utf-8"),
);
const SITE = (process.env.VITE_SITE_URL?.trim() || CONFIG.origin).replace(
  /\/+$/,
  "",
);
const IS_PREVIEW = process.env.VERCEL_ENV === "preview";
const ROBOTS_CONTENT = IS_PREVIEW
  ? "noindex,nofollow,noarchive,max-image-preview:none"
  : "index,follow,max-image-preview:large";
const SITE_NAVIGATION = CONFIG.navigation.map((item) => ({
  name: item.name,
  url: `${SITE}${item.path}`,
}));
const DEFAULT_OG_IMAGE = CONFIG.defaultOgImage;

// Strip a hero preload left by an earlier run so re-running the script on an
// already processed dist/ does not copy the home preload into every route.
const base = readFileSync(join(DIST, "index.html"), "utf-8").replace(
  /\n\s*<link rel="preload" as="image"[^>]*>/g,
  "",
);

// ---------------------------------------------------------------------------
// Route definitions: Italian defaults (primary SEO target)
// ---------------------------------------------------------------------------

const pages = [
  {
    path: "/",
    lang: "it",
    title: "Arras Industries | Software gestionali, siti web e web3",
    h1: "Software gestionali, siti web e web3 per PMI",
    description:
      "Arras Industries è uno studio di ingegneria software che sviluppa gestionali su misura, siti web e integrazioni blockchain per PMI, e segue ogni progetto dall'analisi all'assistenza dopo il rilascio.",
    keywords:
      "software gestionale su misura, sviluppo software per PMI, sviluppo siti web aziendali, seo tecnica siti web, automazione processi aziendali, integrazioni blockchain e web3, sviluppo applicazioni web business, consulenza software Italia",
    ogImage: "/images/og/home.jpg",
    heroImage: "/assets/home/Home_1.webp",
  },
  {
    path: "/about",
    lang: "it",
    title: "Chi siamo | Arras Industries",
    h1: "Chi siamo",
    description:
      "Arras Industries è un team di tre ingegneri, con competenze in architettura software, blockchain e cybersecurity, che sviluppa gestionali, siti web e integrazioni web3.",
    keywords:
      "team arras industries, silvio meneguzzo, silvio meneguzzo blockchain dlt, società sviluppo software Italia, software architect italy, team cybersecurity e sviluppo web, sviluppo gestionali e siti web",
    ogImage: "/images/og/about.jpg",
  },
  {
    path: "/gestionali",
    lang: "it",
    title: "Software Gestionale su Misura per PMI | Arras Industries",
    h1: "Software gestionale su misura per PMI",
    description:
      "Sviluppiamo gestionali su misura per PMI: ordini, magazzino, turni, clienti e report in un unico strumento, con una prima versione utilizzabile in 2-6 settimane.",
    keywords:
      "software gestionale su misura, gestionale per PMI, software ordini e magazzino, gestione turni personale, automazione processi aziendali, sviluppo software aziendale",
    ogImage: "/images/og/gestionali.jpg",
    heroImage: "/assets/gestionali/Gestionali_1.webp",
  },
  {
    path: "/siti-web",
    lang: "it",
    title: "Creazione Siti Web per Aziende e PMI | Arras Industries",
    h1: "Creazione siti web per aziende e PMI",
    description:
      "Realizziamo siti web per aziende e PMI, veloci e impostati per la SEO tecnica, con moduli di contatto e analytics configurati prima della pubblicazione.",
    keywords:
      "realizzazione siti web aziendali, sviluppo siti web aziendali, agenzia web per PMI, seo tecnica per siti web, sviluppatore web Italia, ottimizzazione conversioni sito, lead generation sito aziendale",
    ogImage: "/images/og/siti-web.jpg",
    heroImage: "/assets/websites/Websites_1.webp",
  },
  {
    path: "/web3",
    lang: "it",
    title: "Soluzioni Blockchain e Web3 per Aziende | Arras Industries",
    h1: "Soluzioni blockchain e web3 per aziende",
    description:
      "Integriamo la blockchain nei processi aziendali in cui serve una prova verificabile, come la tracciabilità di filiera, la notarizzazione di documenti, l'identità digitale e le regole eseguite da smart contract.",
    keywords:
      "soluzioni blockchain per aziende, integrazioni web3 per imprese, tracciabilità blockchain, notarizzazione documentale blockchain, identità digitale decentralizzata, smart contract per processi aziendali, integrazione wallet aziendale",
    ogImage: "/images/og/web3.jpg",
    heroImage: "/assets/blockchain/Blockchain_1.webp",
  },
  {
    path: "/formazione",
    lang: "it",
    title: "Formazione Blockchain e AI per Aziende | Arras Industries",
    h1: "Formazione per aziende su blockchain e intelligenza artificiale",
    description:
      "Formazione per aziende: la blockchain spiegata in parole semplici e corsi di intelligenza artificiale per PMI, da zero a un livello avanzato. Si parte da una call gratuita.",
    keywords:
      "formazione blockchain aziende, corso blockchain per dipendenti, formazione blockchain aziendale, corsi intelligenza artificiale PMI, formazione AI aziende, adozione AI in azienda",
    ogImage: DEFAULT_OG_IMAGE,
    heroImage: "/assets/blockchain/Blockchain_1.webp",
  },
  {
    path: "/support",
    lang: "it",
    title: "Sostieni la ricerca | Arras Industries",
    h1: "Sostenete la ricerca aperta su blockchain e DLT",
    description:
      "Donazioni a sostegno della ricerca aperta su blockchain e DLT: articoli scientifici, codice open source e demo pubbliche.",
    keywords:
      "ricerca blockchain open source, donazioni ricerca DLT, Silvio Meneguzzo",
    ogImage: DEFAULT_OG_IMAGE,
  },
  {
    path: "/portfolio",
    lang: "it",
    title: "Portfolio | Arras Industries",
    h1: "Progetti e ricerca",
    description:
      "Il software, i siti web e le pubblicazioni scientifiche di Arras Industries, con i link al codice dei progetti pubblicato su GitHub.",
    keywords:
      "portfolio arras industries, progetti software, progetti web3, progetti blockchain",
    ogImage: DEFAULT_OG_IMAGE,
  },
];

// ---------------------------------------------------------------------------
// Meta-tag replacement helpers
// ---------------------------------------------------------------------------

/**
 * Replace the content="..." value inside a <meta> tag identified by a unique
 * attribute string.  Handles multi-line tags (the Vite build preserves the
 * original formatting).
 */
function replaceMeta(html, attr, newContent) {
  const escaped = attr.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(
    `(<meta[\\s\\S]*?${escaped}[\\s\\S]*?content=")[^"]*(")`
  );
  return html.replace(re, `$1${newContent}$2`);
}

function replaceLink(html, rel, attr, newValue) {
  const re = new RegExp(
    `(<link[\\s\\S]*?rel="${rel}"[\\s\\S]*?${attr}=")[^"]*(")`
  );
  return html.replace(re, `$1${newValue}$2`);
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function upsertJsonLd(html, jsonText) {
  const scriptTag = `<script id="ld-json-arras-static" type="application/ld+json">${jsonText}</script>`;
  const re =
    /<script id="ld-json-arras-static" type="application\/ld\+json">[\s\S]*?<\/script>/;
  if (re.test(html)) return html.replace(re, scriptTag);
  return html.replace("</head>", `    ${scriptTag}\n  </head>`);
}

// ---------------------------------------------------------------------------
// Generate per-route HTML
// ---------------------------------------------------------------------------

for (const page of pages) {
  const canonical =
    page.path === "/" ? `${SITE}/` : `${SITE}${page.path}`;

  let html = base;

  // lang
  html = html.replace(/<html lang="[^"]*"/, `<html lang="${page.lang}"`);

  // <title>
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`);
  html = html.replace(
    /(<h1 id="seo-fallback-h1" class="seo-fallback">)[\s\S]*?(<\/h1>)/,
    `$1${escapeHtml(page.h1)}$2`
  );

  // Standard meta
  html = replaceMeta(html, 'name="robots"', ROBOTS_CONTENT);
  html = replaceMeta(html, 'name="description"', page.description);
  html = replaceMeta(html, 'name="keywords"', page.keywords);

  // Canonical
  html = replaceLink(html, "canonical", "href", canonical);

  // Open Graph
  html = replaceMeta(html, 'property="og:title"', page.title);
  html = replaceMeta(html, 'property="og:description"', page.description);
  html = replaceMeta(html, 'property="og:url"', canonical);
  const ogImageUrl = `${SITE}${page.ogImage}`;
  html = replaceMeta(html, 'property="og:image"', ogImageUrl);
  html = replaceMeta(html, 'property="og:image:width"', String(CONFIG.ogImageWidth));
  html = replaceMeta(html, 'property="og:image:height"', String(CONFIG.ogImageHeight));
  html = replaceMeta(html, 'property="og:locale"', "it_IT");
  html = replaceMeta(html, 'property="og:locale:alternate"', "en_GB");

  // Twitter
  html = replaceMeta(html, 'name="twitter:title"', page.title);
  html = replaceMeta(html, 'name="twitter:description"', page.description);
  html = replaceMeta(html, 'name="twitter:image"', ogImageUrl);

  // Let the browser fetch the hero frame (the likely LCP image) together with
  // the HTML instead of after the JavaScript has loaded.
  if (page.heroImage) {
    html = html.replace(
      "</head>",
      `  <link rel="preload" as="image" href="${page.heroImage}" type="image/webp" fetchpriority="high" />\n  </head>`,
    );
  }

  const pageLabel = page.title.split("|")[0].trim();
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE}/#organization`,
        name: CONFIG.name,
        url: `${SITE}/`,
        logo: `${SITE}${CONFIG.logoPath}`,
        email: CONFIG.email,
        telephone: CONFIG.phoneE164,
        contactPoint: {
          "@type": "ContactPoint",
          ...CONFIG.contactPoint,
          email: CONFIG.email,
          telephone: CONFIG.phoneE164,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: `${SITE}/`,
        name: CONFIG.name,
        inLanguage: "it-IT",
      },
      {
        "@type": "SiteNavigationElement",
        "@id": `${SITE}/#site-navigation`,
        name: SITE_NAVIGATION.map((item) => item.name),
        url: SITE_NAVIGATION.map((item) => item.url),
      },
      ...(page.path === "/"
        ? []
        : [
            {
              "@type": "BreadcrumbList",
              "@id": `${canonical}#breadcrumb`,
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: `${SITE}/`,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: pageLabel,
                  item: canonical,
                },
              ],
            },
          ]),
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: page.title,
        description: page.description,
        inLanguage: "it-IT",
        isPartOf: {
          "@id": `${SITE}/#website`,
        },
      },
    ],
  };
  html = upsertJsonLd(html, JSON.stringify(structuredData));

  // Write file
  if (page.path === "/") {
    writeFileSync(join(DIST, "index.html"), html);
  } else {
    const dir = join(DIST, page.path.slice(1));
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), html);
  }

  console.log(`  \u2713 ${page.path}`);
}

console.log(
  `\nInjected unique meta tags into ${pages.length} route HTML files.`
);

// ---------------------------------------------------------------------------
// Build-time checks: every referenced image must exist in dist/
// ---------------------------------------------------------------------------

const referencedFiles = new Set([
  CONFIG.logoPath,
  CONFIG.defaultOgImage,
  ...pages.map((page) => page.ogImage),
  ...pages.map((page) => page.heroImage).filter(Boolean),
]);
const missing = [...referencedFiles].filter(
  (file) => !existsSync(join(DIST, file.replace(/^\//, ""))),
);
if (missing.length > 0) {
  console.error(
    `\nprerender-meta: these files are referenced in meta tags but missing from dist/: ${missing.join(", ")}`,
  );
  process.exit(1);
}

// ---------------------------------------------------------------------------
// Build-time check: the only email addresses that may ship are the
// site's own (CONFIG.email's domain) and the form placeholders. Anything
// else, such as an old personal or Gmail address, fails the build.
// ---------------------------------------------------------------------------

const OWN_DOMAIN = CONFIG.email.split("@")[1].toLowerCase();
const PLACEHOLDER_ADDRESSES = new Set(["nome@azienda.it", "name@company.com"]);
const EMAIL_PATTERN = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const TEXT_EXTENSIONS = /\.(html|js|css|json|xml|txt|webmanifest)$/i;

function listTextFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return listTextFiles(full);
    return TEXT_EXTENSIONS.test(entry.name) ? [full] : [];
  });
}

const isAllowedAddress = (address) => {
  const lower = address.toLowerCase();
  return lower.endsWith(`@${OWN_DOMAIN}`) || PLACEHOLDER_ADDRESSES.has(lower);
};

const foreignAddresses = listTextFiles(DIST).flatMap((file) => {
  const found = readFileSync(file, "utf-8").match(EMAIL_PATTERN) ?? [];
  return [...new Set(found)]
    .filter((address) => !isAllowedAddress(address))
    .map((address) => `${relative(DIST, file)} (${address})`);
});
if (foreignAddresses.length > 0) {
  console.error(
    `\nprerender-meta: email addresses outside @${OWN_DOMAIN} found in dist/: ${foreignAddresses.join(", ")}`,
  );
  process.exit(1);
}

// ---------------------------------------------------------------------------
// sitemap.xml, generated from the same route list
// ---------------------------------------------------------------------------

const lastmod = new Date().toISOString().slice(0, 10);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map(
    (page) =>
      `  <url>\n    <loc>${page.path === "/" ? `${SITE}/` : `${SITE}${page.path}`}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`,
  ),
  "</urlset>",
  "",
].join("\n");
writeFileSync(join(DIST, "sitemap.xml"), sitemap);
console.log(`Wrote sitemap.xml with ${pages.length} URLs.`);
