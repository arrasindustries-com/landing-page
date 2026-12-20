import { SITE_ORIGIN } from "@/config/site";
import { aboutContent } from "@/content/about";
import { aboutSchema } from "@/lib/schema";
import { team } from "@/lib/team";
import { translations } from "@/lib/translations";
import type { SeoBuilder } from "../pageSeo";

/** About: an AboutPage node and one Person node per team member. */
export const aboutSeo: SeoBuilder = (language) => {
  const content = aboutContent[language];
  return {
    title: content.seo.title,
    description: content.seo.description,
    heading: content.hero.title,
    path: "/about",
    cardImages: team.map((person) => person.portrait),
    jsonLd: aboutSchema({
      origin: SITE_ORIGIN,
      language,
      name: translations[language].nav.about,
      team,
    }),
  };
};
