/** Builds the SEO data of a service page from its copy. */
import type { ServicePage } from "@/content/servicePage";
import type { Language } from "@/lib/translations";
import type { PageSeo } from "@/seo/pageSeo";

/** Site data the structured data refers to. */
export interface ServiceSeoSite {
  /** Canonical origin without a trailing slash. */
  origin: string;
  /** Country code the services are offered in. */
  areaServed: string;
}

/** Title, description and the Service and FAQPage nodes in one language. */
export function buildServiceSeo(
  page: ServicePage,
  language: Language,
  site: ServiceSeoSite,
): PageSeo {
  const copy = page[language];
  const pageUrl = `${site.origin}${page.path}`;

  return {
    title: copy.seo.title,
    description: copy.seo.description,
    heading: copy.hero.title,
    path: page.path,
    jsonLd: [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: copy.seo.serviceName,
        description: copy.seo.serviceDescription,
        provider: { "@type": "Organization", "@id": `${site.origin}/#organization` },
        serviceType: copy.seo.serviceType,
        areaServed: site.areaServed,
        url: pageUrl,
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: copy.faq.items.map((item) => ({
          "@type": "Question",
          name: item.title,
          acceptedAnswer: { "@type": "Answer", text: item.content },
        })),
      },
    ],
  };
}
