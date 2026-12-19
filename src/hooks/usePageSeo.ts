import { useEffect, useMemo } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { SITE, SITE_ORIGIN } from "@/config/site";

export interface PageSeoConfig {
  titleIt: string;
  titleEn: string;
  descriptionIt: string;
  descriptionEn: string;
  keywordsIt: string[];
  keywordsEn: string[];
  /** Route path, starting with "/". Used for the canonical URL. */
  path: string;
  /** Path of a 1200x630 image under public/. Defaults to the site image. */
  ogImagePath?: string;
  /** Page-specific schema.org nodes. A node whose @id matches a site-wide node is merged into it. */
  jsonLd: object[];
  /** Ask search engines not to index the page (404 and similar). */
  noindex?: boolean;
}

/** Id of the JSON-LD script written by scripts/prerender-meta.mjs. */
const JSON_LD_ID = "ld-json-arras-static";

type JsonLdNode = { "@id"?: string } & Record<string, unknown>;

/** Organization, WebSite and navigation nodes shared by every page. */
function siteWideNodes(): JsonLdNode[] {
  return [
    {
      "@type": "Organization",
      "@id": `${SITE_ORIGIN}/#organization`,
      name: SITE.name,
      url: `${SITE_ORIGIN}/`,
      logo: `${SITE_ORIGIN}${SITE.logoPath}`,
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
      "@id": `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: SITE.name,
      inLanguage: "it-IT",
    },
    {
      "@type": "SiteNavigationElement",
      "@id": `${SITE_ORIGIN}/#site-navigation`,
      name: SITE.navigation.map((item) => item.name),
      url: SITE.navigation.map((item) => `${SITE_ORIGIN}${item.path}`),
    },
  ];
}

/** Merges nodes by @id: a later node's properties override an earlier node's. */
function mergeById(nodes: JsonLdNode[]): JsonLdNode[] {
  const byId = new Map<string, JsonLdNode>();
  const anonymous: JsonLdNode[] = [];
  for (const node of nodes) {
    const id = node["@id"];
    if (id) byId.set(id, { ...byId.get(id), ...node });
    else anonymous.push(node);
  }
  return [...byId.values(), ...anonymous];
}

/**
 * Keeps title, meta tags, canonical and JSON-LD in step with the current
 * route and language. It rewrites the prerendered JSON-LD script instead of
 * adding a second one, so each page exposes a single @graph.
 */
export function usePageSeo(config: PageSeoConfig) {
  const { language } = useLanguage();

  // Pages build the config inline on every render; compare it by value so
  // the effect only runs when something actually changes.
  const configKey = JSON.stringify(config);
  const stableConfig = useMemo(
    () => JSON.parse(configKey) as PageSeoConfig,
    [configKey],
  );

  useEffect(() => {
    const canonicalUrl = `${SITE_ORIGIN}${stableConfig.path}`;
    const currentHost = window.location.hostname.toLowerCase();
    const canonicalHost = new URL(SITE_ORIGIN).hostname.toLowerCase();
    const isPreviewHost =
      currentHost.endsWith(".vercel.app") && currentHost !== canonicalHost;
    const isItalian = language === "it";

    const title = isItalian ? stableConfig.titleIt : stableConfig.titleEn;
    const description = isItalian
      ? stableConfig.descriptionIt
      : stableConfig.descriptionEn;
    const keywordList = isItalian ? stableConfig.keywordsIt : stableConfig.keywordsEn;
    const keywords = keywordList.join(", ");
    const ogImage = `${SITE_ORIGIN}${stableConfig.ogImagePath || SITE.defaultOgImage}`;

    document.title = title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector) as HTMLMetaElement | null;
      if (el) el.content = content;
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[name="keywords"]', keywords);
    setMeta("meta[property='og:title']", title);
    setMeta("meta[property='og:description']", description);
    setMeta("meta[property='og:url']", canonicalUrl);
    setMeta("meta[property='og:site_name']", SITE.name);
    setMeta("meta[property='og:locale']", isItalian ? "it_IT" : "en_US");
    setMeta("meta[property='og:locale:alternate']", isItalian ? "en_US" : "it_IT");
    setMeta("meta[name='twitter:title']", title);
    setMeta("meta[name='twitter:description']", description);
    setMeta(
      "meta[name='robots']",
      isPreviewHost || stableConfig.noindex
        ? "noindex,nofollow,noarchive,max-image-preview:none"
        : "index,follow,max-image-preview:large",
    );
    setMeta("meta[property='og:image']", ogImage);
    setMeta("meta[property='og:image:width']", String(SITE.ogImageWidth));
    setMeta("meta[property='og:image:height']", String(SITE.ogImageHeight));
    setMeta("meta[name='twitter:image']", ogImage);

    const canonical = document.querySelector(
      "link[rel='canonical']",
    ) as HTMLLinkElement | null;
    if (canonical) canonical.href = canonicalUrl;

    const isHome = stableConfig.path === "/";
    const breadcrumb: JsonLdNode[] = isHome
      ? []
      : [
          {
            "@type": "BreadcrumbList",
            "@id": `${canonicalUrl}#breadcrumb`,
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
              {
                "@type": "ListItem",
                position: 2,
                name: title.split("|")[0].trim(),
                item: canonicalUrl,
              },
            ],
          },
        ];

    const webPage: JsonLdNode = {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      inLanguage: isItalian ? "it-IT" : "en-US",
      keywords,
      isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
      about: keywordList.slice(0, 3).map((kw) => ({ "@type": "Thing", name: kw })),
    };

    const schema = {
      "@context": "https://schema.org",
      "@graph": mergeById([
        ...siteWideNodes(),
        ...breadcrumb,
        ...(stableConfig.jsonLd as JsonLdNode[]),
        webPage,
      ]),
    };

    // Older builds added a second script; drop it if a cached page has one.
    document.getElementById("ld-json-arras")?.remove();

    let script = document.getElementById(JSON_LD_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = JSON_LD_ID;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.text = JSON.stringify(schema);
  }, [language, stableConfig]);
}
