/** Copy of the portfolio page, one typed object per language. */
import type { Language } from "@/lib/translations";
import type { WorkLinkKind } from "@/lib/projects";

/** Ids of the three sections; other pages link to them as /portfolio#id. */
export const PORTFOLIO_SECTIONS = {
  websites: "siti",
  research: "ricerca",
  publications: "pubblicazioni",
} as const;

export interface PortfolioContent {
  seo: { title: string; description: string };
  hero: { title: string; lead: string };
  /** Accessible name of the in-page index. */
  indexLabel: string;
  websites: {
    title: string;
    /** Caption of the address of a website. */
    siteLabel: string;
    visit: string;
  };
  research: {
    title: string;
    aside: string;
    /** Caption printed before each kind of outbound link. */
    linkLabels: Record<WorkLinkKind, string>;
  };
  publications: {
    title: string;
    filterLabel: string;
    all: string;
    /** Sentence that closes the list and leads to the donation page. */
    support: string;
  };
  /** Alt text of a picture; the project name is appended. */
  screenshotAlt: string;
  logoAlt: string;
}

export const portfolioContent: Record<Language, PortfolioContent> = {
  it: {
    seo: {
      title: "Portfolio | Arras Industries",
      description:
        "Un sito che abbiamo realizzato, i progetti open source e le pubblicazioni scientifiche di Arras Industries, con i link al codice pubblicato su GitHub.",
    },
    hero: {
      title: "Progetti e ricerca.",
      lead: "Un sito che abbiamo realizzato, i progetti open source dello studio e le nostre pubblicazioni scientifiche. Il codice dei progetti è pubblico su GitHub.",
    },
    indexLabel: "In questa pagina",
    websites: {
      title: "Siti web",
      siteLabel: "Sito",
      visit: "Visitate il sito",
    },
    research: {
      title: "Ricerca e open source",
      aside: "I progetti open source dello studio, con il codice pubblico su GitHub.",
      linkLabels: {
        page: "Pagina del progetto",
        demo: "Demo",
        repo: "Codice",
        paper: "Articolo",
      },
    },
    publications: {
      title: "Pubblicazioni",
      filterLabel: "Filtrate per tipo",
      all: "Tutte",
      support: "Questa ricerca è aperta. Se vi è utile, potete sostenerla.",
    },
    screenshotAlt: "Schermata di",
    logoAlt: "Logo di",
  },
  en: {
    seo: {
      title: "Portfolio | Arras Industries",
      description:
        "A website we built, open-source projects and research publications by Arras Industries, with links to the code published on GitHub.",
    },
    hero: {
      title: "Projects and research.",
      lead: "A website we built, the studio's open-source projects and our research publications. The project code is published on GitHub.",
    },
    indexLabel: "On this page",
    websites: {
      title: "Websites",
      siteLabel: "Website",
      visit: "Visit the site",
    },
    research: {
      title: "Research and open source",
      aside: "The studio's open-source projects, with the code published on GitHub.",
      linkLabels: {
        page: "Project page",
        demo: "Demo",
        repo: "Code",
        paper: "Paper",
      },
    },
    publications: {
      title: "Publications",
      filterLabel: "Filter by type",
      all: "All",
      support: "This research is open. If it is useful to you, you can support it.",
    },
    screenshotAlt: "Screenshot of",
    logoAlt: "Logo of",
  },
};
