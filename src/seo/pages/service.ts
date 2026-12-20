import { SITE, SITE_ORIGIN } from "@/config/site";
import type { ServicePage } from "@/content/servicePage";
import { buildServiceSeo } from "@/lib/serviceSeo";
import type { SeoBuilder } from "../pageSeo";

/** SEO builder of a service page, bound to the site's origin and country. */
export function serviceSeo(page: ServicePage): SeoBuilder {
  return (language) =>
    buildServiceSeo(page, language, {
      origin: SITE_ORIGIN,
      areaServed: SITE.contactPoint.areaServed,
    });
}
