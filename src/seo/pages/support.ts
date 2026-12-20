import { supportContent } from "@/content/support";
import type { SeoBuilder } from "../pageSeo";

/** Research support page: no page-specific structured data. */
export const supportSeo: SeoBuilder = (language) => {
  const content = supportContent[language];
  return {
    title: content.seo.title,
    description: content.seo.description,
    heading: content.hero.title,
    path: "/support",
    jsonLd: [],
  };
};
