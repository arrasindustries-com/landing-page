/**
 * Head data of a page: title, description, canonical, robots, sharing image
 * and the JSON-LD graph. Pure, so the same functions feed the browser hook
 * (src/hooks/usePageSeo.ts) and the build script that writes one HTML file
 * per route (scripts/prerender-meta.mjs).
 */
import { SITE } from "@/config/site";
import { LANGUAGE_TAG, type Language } from "@/lib/translations";

/** A schema.org node. Nodes that share an @id are merged into one. */
export type JsonLdNode = { "@id"?: string } & Record<string, unknown>;

/** What a page declares about itself, in one language. */
export interface PageSeo {
  title: string;
  description: string;
  /** The page's h1, repeated in the block shown when JavaScript is off. */
  heading: string;
  /** Route path, starting with "/". Used for the canonical URL. */
  path: string;
  /** Page-specific nodes; one whose @id matches a site-wide node extends it. */
  jsonLd: JsonLdNode[];
  /** Keep the page out of search results (404 and similar). */
  noindex?: boolean;
  /**
   * Pictures under public/ printed on the page's sharing card by
   * scripts/og-cards.mjs. Without them the card is type only.
   */
  cardImages?: string[];
}

/** Builds a page's SEO data in the language being read. */
export type SeoBuilder = (language: Language) => PageSeo;

/** Where the page is being built or shown. */
export interface HeadEnvironment {
  /** Canonical origin without a trailing slash. */
  origin: string;
  /** True on a preview deployment, which must never be indexed. */
  preview: boolean;
}

/** Values written into the document head. */
export interface PageHead {
  /** Value of the lang attribute of the html element. */
  lang: Language;
  title: string;
  description: string;
  /** Null when the page must not declare a canonical URL. */
  canonical: string | null;
  robots: string;
  siteName: string;
  /** Null when the page has no address of its own (404). */
  ogUrl: string | null;
  ogLocale: string;
  ogImage: string;
  ogImageAlt: string;
  ogImageWidth: number;
  ogImageHeight: number;
  /** The complete schema.org document of the page. */
  jsonLd: { "@context": string; "@graph": JsonLdNode[] };
}

/** One meta tag of the head: `<meta name|property="key" content="value">`. */
export interface HeadMetaEntry {
  attribute: "name" | "property";
  key: string;
  /** Null when the page must not carry the tag. */
  value: string | null;
}

const ROBOTS_INDEX = "index,follow,max-image-preview:large";
const ROBOTS_NOINDEX = "noindex,nofollow,noarchive,max-image-preview:none";
const OG_LOCALE: Record<Language, string> = { it: "it_IT", en: "en_GB" };
const HOME_PATH = "/";
const HOME_CARD_NAME = "home";
const CARD_EXTENSION = "jpg";

/**
 * Path under public/ of the sharing card of a route: "/" gives
 * ".../home.jpg", "/siti-web" gives ".../siti-web.jpg". The cards are
 * written by scripts/og-cards.mjs, one per route.
 */
export function ogImagePathFor(path: string): string {
  const name = path === HOME_PATH ? HOME_CARD_NAME : path.replace(/^\//, "");
  return `${SITE.ogImageDir}/${name}.${CARD_EXTENSION}`;
}

/** Merges nodes by @id: a later node's properties override an earlier node's. */
export function mergeById(nodes: JsonLdNode[]): JsonLdNode[] {
  const byId = new Map<string, JsonLdNode>();
  const anonymous: JsonLdNode[] = [];
  for (const node of nodes) {
    const id = node["@id"];
    if (id) byId.set(id, { ...byId.get(id), ...node });
    else anonymous.push(node);
  }
  return [...byId.values(), ...anonymous];
}

/** Organization and WebSite nodes shared by every page. */
function siteWideNodes(origin: string): JsonLdNode[] {
  return [
    {
      "@type": "Organization",
      "@id": `${origin}/#organization`,
      name: SITE.name,
      url: `${origin}/`,
      logo: `${origin}${SITE.logoPath}`,
      email: SITE.email,
      telephone: SITE.phoneE164,
      contactPoint: {
        "@type": "ContactPoint",
        ...SITE.contactPoint,
        email: SITE.email,
        telephone: SITE.phoneE164,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${origin}/#website`,
      url: `${origin}/`,
      name: SITE.name,
      inLanguage: Object.values(LANGUAGE_TAG),
    },
  ];
}

/** Part of a "Page | Site" title that names the page. */
export function pageName(title: string): string {
  const parts = title.split("|").map((part) => part.trim());
  return parts.find((part) => part !== SITE.name) ?? title.trim();
}

/** Home > page trail. The home page itself has none. */
function breadcrumbNodes(seo: PageSeo, origin: string, pageUrl: string): JsonLdNode[] {
  if (seo.path === HOME_PATH) return [];
  return [
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
        { "@type": "ListItem", position: 2, name: pageName(seo.title), item: pageUrl },
      ],
    },
  ];
}

/**
 * Builds the head of a page. A page marked noindex gets no canonical, no
 * og:url and no breadcrumb or WebPage node: its address is not one the site
 * wants listed, and it shares the home page's card.
 */
export function buildPageHead(seo: PageSeo, language: Language, env: HeadEnvironment): PageHead {
  const { origin } = env;
  const pageUrl = `${origin}${seo.path}`;
  const indexable = !seo.noindex;

  const pageNodes: JsonLdNode[] = indexable
    ? [
        ...breadcrumbNodes(seo, origin, pageUrl),
        ...seo.jsonLd,
        {
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: seo.title,
          description: seo.description,
          inLanguage: LANGUAGE_TAG[language],
          isPartOf: { "@id": `${origin}/#website` },
        },
      ]
    : [];

  return {
    lang: language,
    title: seo.title,
    description: seo.description,
    canonical: indexable ? pageUrl : null,
    robots: indexable && !env.preview ? ROBOTS_INDEX : ROBOTS_NOINDEX,
    siteName: SITE.name,
    ogUrl: indexable ? pageUrl : null,
    ogLocale: OG_LOCALE[language],
    ogImage: `${origin}${ogImagePathFor(indexable ? seo.path : HOME_PATH)}`,
    ogImageAlt: seo.title,
    ogImageWidth: SITE.ogImageWidth,
    ogImageHeight: SITE.ogImageHeight,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": mergeById([...siteWideNodes(origin), ...pageNodes]),
    },
  };
}

/**
 * The meta tags of a head, in document order. The build script and the
 * browser hook both loop over this list, so a tag is declared once.
 */
export function headMetaEntries(head: PageHead): HeadMetaEntry[] {
  return [
    { attribute: "name", key: "robots", value: head.robots },
    { attribute: "name", key: "description", value: head.description },
    { attribute: "property", key: "og:site_name", value: head.siteName },
    { attribute: "property", key: "og:title", value: head.title },
    { attribute: "property", key: "og:description", value: head.description },
    { attribute: "property", key: "og:url", value: head.ogUrl },
    { attribute: "property", key: "og:image", value: head.ogImage },
    { attribute: "property", key: "og:image:alt", value: head.ogImageAlt },
    { attribute: "property", key: "og:image:width", value: String(head.ogImageWidth) },
    { attribute: "property", key: "og:image:height", value: String(head.ogImageHeight) },
    { attribute: "property", key: "og:locale", value: head.ogLocale },
    { attribute: "name", key: "twitter:title", value: head.title },
    { attribute: "name", key: "twitter:description", value: head.description },
    { attribute: "name", key: "twitter:image", value: head.ogImage },
  ];
}
