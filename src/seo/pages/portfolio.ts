import { SITE_ORIGIN } from "@/config/site";
import { portfolioContent } from "@/content/portfolio";
import { projects, websites } from "@/lib/projects";
import { publications } from "@/lib/publications";
import { portfolioSchema } from "@/lib/schema";
import { translations } from "@/lib/translations";
import type { SeoBuilder } from "../pageSeo";

/** Portfolio: a CollectionPage listing websites, projects and papers. */
export const portfolioSeo: SeoBuilder = (language) => {
  const content = portfolioContent[language];
  return {
    title: content.seo.title,
    description: content.seo.description,
    heading: content.hero.title,
    path: "/portfolio",
    jsonLd: portfolioSchema({
      origin: SITE_ORIGIN,
      language,
      name: translations[language].nav.portfolio,
      websites,
      projects,
      publications,
    }),
  };
};
