import { describe, expect, it } from "vitest";
import { SITE } from "@/config/site";
import {
  buildPageHead,
  headMetaEntries,
  mergeById,
  ogImagePathFor,
  pageName,
  type PageSeo,
} from "./pageSeo";
import { ROUTE_PATHS } from "./routePaths";
import { ROUTE_SEO, notFoundSeo } from "./routes";

const ORIGIN = "https://site.example";
const LIVE = { origin: ORIGIN, preview: false };
const MAX_DESCRIPTION = 160;

const PAGE: PageSeo = {
  title: "Servizi | Studio",
  description: "Cosa facciamo.",
  heading: "Servizi.",
  path: "/servizi",
  jsonLd: [{ "@type": "Service", "@id": `${ORIGIN}/servizi#service`, name: "Servizio" }],
};

const typesOf = (head: ReturnType<typeof buildPageHead>) =>
  head.jsonLd["@graph"].map((node) => node["@type"]);

describe("mergeById", () => {
  it("merges nodes that share an @id, later properties winning", () => {
    expect(
      mergeById([
        { "@id": "a", name: "first", url: "u" },
        { "@id": "b", name: "other" },
        { "@id": "a", name: "second", extra: 1 },
      ]),
    ).toEqual([
      { "@id": "a", name: "second", url: "u", extra: 1 },
      { "@id": "b", name: "other" },
    ]);
  });

  it("keeps nodes without an @id as they are, after the merged ones", () => {
    const anonymous = { "@type": "Thing", name: "x" };
    expect(mergeById([anonymous, { "@id": "a" }, anonymous])).toEqual([
      { "@id": "a" },
      anonymous,
      anonymous,
    ]);
  });

  it("does not change its input", () => {
    const first = { "@id": "a", name: "first" };
    mergeById([first, { "@id": "a", name: "second" }]);
    expect(first).toEqual({ "@id": "a", name: "first" });
  });
});

describe("buildPageHead", () => {
  it("gives an indexable page its canonical, breadcrumb and WebPage node", () => {
    const head = buildPageHead(PAGE, "it", LIVE);
    expect(head.canonical).toBe(`${ORIGIN}/servizi`);
    expect(head.robots).toMatch(/^index,follow/);
    expect(head.ogLocale).toBe("it_IT");
    expect(head.ogUrl).toBe(`${ORIGIN}/servizi`);
    expect(head.ogImage).toBe(`${ORIGIN}${SITE.ogImageDir}/servizi.jpg`);
    expect(head.ogImageAlt).toBe(PAGE.title);
    expect(typesOf(head)).toEqual([
      "Organization",
      "WebSite",
      "BreadcrumbList",
      "Service",
      "WebPage",
    ]);
  });

  it("uses British English tags in English", () => {
    const head = buildPageHead(PAGE, "en", LIVE);
    expect(head.ogLocale).toBe("en_GB");
    expect(head.jsonLd["@graph"].at(-1)?.inLanguage).toBe("en-GB");
  });

  it("drops canonical and page nodes when the page is noindex", () => {
    const head = buildPageHead({ ...PAGE, noindex: true }, "it", LIVE);
    expect(head.canonical).toBeNull();
    expect(head.robots).toMatch(/^noindex/);
    expect(typesOf(head)).toEqual(["Organization", "WebSite"]);
    // No address of its own: no og:url, and the home page's card.
    expect(head.ogUrl).toBeNull();
    expect(head.ogImage).toBe(`${ORIGIN}${ogImagePathFor("/")}`);
    expect(headMetaEntries(head).find((entry) => entry.key === "og:url")?.value).toBeNull();
  });

  it("keeps a preview deployment out of the index but leaves the canonical", () => {
    const head = buildPageHead(PAGE, "it", { origin: ORIGIN, preview: true });
    expect(head.robots).toMatch(/^noindex/);
    expect(head.canonical).toBe(`${ORIGIN}/servizi`);
  });

  it("has no breadcrumb on the home page", () => {
    expect(typesOf(buildPageHead({ ...PAGE, path: "/" }, "it", LIVE))).not.toContain(
      "BreadcrumbList",
    );
  });

  it("names the breadcrumb after the page, wherever the site name is in the title", () => {
    expect(pageName("Servizi | Arras Industries")).toBe("Servizi");
    expect(pageName(`${SITE.name} | Gestionali`)).toBe("Gestionali");
    expect(pageName("Senza separatore")).toBe("Senza separatore");
  });

  it("declares both site languages on the WebSite node", () => {
    const site = buildPageHead(PAGE, "it", LIVE).jsonLd["@graph"].find(
      (node) => node["@type"] === "WebSite",
    );
    expect(site?.inLanguage).toEqual(["it-IT", "en-GB"]);
  });

  it("lists each meta tag once", () => {
    const keys = headMetaEntries(buildPageHead(PAGE, "it", LIVE)).map(
      (entry) => `${entry.attribute}=${entry.key}`,
    );
    expect(new Set(keys).size).toBe(keys.length);
    expect(keys).toContain("property=og:image:alt");
  });

  it("carries no keywords", () => {
    expect(JSON.stringify(buildPageHead(PAGE, "it", LIVE))).not.toContain("keywords");
  });
});

describe("route SEO data", () => {
  it.each(ROUTE_PATHS)("%s has a title, a description and a heading in both languages", (path) => {
    for (const language of ["it", "en"] as const) {
      const seo = ROUTE_SEO[path](language);
      expect(seo.path).toBe(path);
      expect(seo.title).toContain(SITE.name);
      expect(seo.description.length).toBeGreaterThan(40);
      // Search results cut a description at about 160 characters.
      expect(seo.description.length, `${path} ${language}: ${seo.description}`).toBeLessThanOrEqual(
        MAX_DESCRIPTION,
      );
      expect(seo.heading.length).toBeGreaterThan(0);
    }
  });

  it("gives every route its own title and description", () => {
    for (const language of ["it", "en"] as const) {
      const all = ROUTE_PATHS.map((path) => ROUTE_SEO[path](language));
      expect(new Set(all.map((seo) => seo.title)).size).toBe(all.length);
      expect(new Set(all.map((seo) => seo.description)).size).toBe(all.length);
    }
  });

  it("marks the not-found page noindex", () => {
    expect(notFoundSeo("/nope")("it").noindex).toBe(true);
  });
});
