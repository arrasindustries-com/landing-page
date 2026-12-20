import { SITE, SITE_ORIGIN } from "@/config/site";
import { translations } from "@/lib/translations";
import type { SeoBuilder } from "../pageSeo";

const PATH = "/contatti";

/** Contact page: title from the navigation label, a ContactPage node. */
export const contactSeo: SeoBuilder = (language) => {
  const t = translations[language];
  return {
    title: `${t.nav.contact} | ${SITE.name}`,
    description: t.contact.subtitle,
    heading: t.contact.title,
    path: PATH,
    jsonLd: [
      {
        "@type": "ContactPage",
        "@id": `${SITE_ORIGIN}${PATH}#contact`,
        url: `${SITE_ORIGIN}${PATH}`,
        name: t.nav.contact,
      },
    ],
  };
};
