import { SITE, SITE_ORIGIN } from "@/config/site";
import { homeContent } from "@/content/home";
import type { SeoBuilder } from "../pageSeo";

/** Home: adds what the studio does to the site-wide Organization node. */
export const homeSeo: SeoBuilder = (language) => {
  const content = homeContent[language];
  return {
    title: content.seo.title,
    description: content.seo.description,
    heading: content.hero.title,
    path: "/",
    jsonLd: [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        knowsAbout: content.seo.serviceTypes,
        areaServed: SITE.contactPoint.areaServed,
      },
    ],
  };
};
