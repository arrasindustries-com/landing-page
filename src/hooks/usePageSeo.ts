import { useEffect } from "react";
import { SITE_ORIGIN } from "@/config/site";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  buildPageHead,
  headMetaEntries,
  type HeadMetaEntry,
  type PageHead,
  type SeoBuilder,
} from "@/seo/pageSeo";

/** Id of the JSON-LD script written by scripts/prerender-meta.mjs. */
const JSON_LD_ID = "ld-json-arras-static";
const PREVIEW_HOST_SUFFIX = ".vercel.app";

/** True on a preview deployment, recognised by its host name. */
function isPreviewHost(): boolean {
  const current = window.location.hostname.toLowerCase();
  const canonical = new URL(SITE_ORIGIN).hostname.toLowerCase();
  return current.endsWith(PREVIEW_HOST_SUFFIX) && current !== canonical;
}

/** Sets a meta tag, creating it if needed; a null value removes it. */
function setMeta({ attribute, key, value }: HeadMetaEntry): void {
  const existing = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (value === null) {
    existing?.remove();
    return;
  }
  const meta = existing ?? document.createElement("meta");
  meta.setAttribute(attribute, key);
  meta.content = value;
  if (!existing) document.head.appendChild(meta);
}

/** Sets the canonical link, creating it if needed; null removes it. */
function setCanonical(href: string | null): void {
  const existing = document.querySelector<HTMLLinkElement>("link[rel='canonical']");
  if (href === null) {
    existing?.remove();
    return;
  }
  const link = existing ?? document.createElement("link");
  link.rel = "canonical";
  link.href = href;
  if (!existing) document.head.appendChild(link);
}

/**
 * Rewrites the prerendered JSON-LD script instead of adding a second one, so
 * each page exposes a single @graph.
 */
function setJsonLd(data: PageHead["jsonLd"]): void {
  const existing = document.querySelector<HTMLScriptElement>(`script#${JSON_LD_ID}`);
  const script = existing ?? document.createElement("script");
  script.id = JSON_LD_ID;
  script.type = "application/ld+json";
  script.text = JSON.stringify(data);
  if (!existing) document.head.appendChild(script);
}

/** Writes a page head into the document. */
function applyHead(head: PageHead): void {
  document.title = head.title;
  headMetaEntries(head).forEach(setMeta);
  setCanonical(head.canonical);
  setJsonLd(head.jsonLd);
}

/**
 * Keeps title, meta tags, canonical and JSON-LD in step with the page and
 * the language. `build` must be a stable reference: a builder from
 * src/seo/pages/, which the build script reads too, or a memoised one.
 */
export function usePageSeo(build: SeoBuilder): void {
  const { language } = useLanguage();
  useEffect(() => {
    const environment = { origin: SITE_ORIGIN, preview: isPreviewHost() };
    applyHead(buildPageHead(build(language), language, environment));
  }, [build, language]);
}
