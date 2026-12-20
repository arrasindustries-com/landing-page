/** Copy of the research support page, one typed object per language. */
import type { Language } from "@/lib/translations";

import type { WorkCount } from "@/lib/counts";

export interface SupportContent {
  seo: { title: string; description: string };
  hero: { title: string };
  /** What the research produces, each item with the place to check it. */
  outputs: {
    heading: string;
    /** Link to the portfolio, level with the heading. */
    link: string;
    items: Array<{
      /** Figure counted from the data files and printed before the title. */
      count?: WorkCount;
      title: string;
      text: string;
      /** Route where the item can be checked; omitted for the demo item. */
      to?: string;
      /** Label of the link that follows the text. */
      linkLabel: string;
    }>;
  };
  /** Terms of the donations, as labelled rows. */
  terms: {
    heading: string;
    rows: Array<{ label: string; text: string }>;
    /** Last row: the sentence that sends client enquiries to the contact page. */
    contact: { label: string; before: string; link: string; after: string };
  };
}

/**
 * Name of the project whose public demo the page links to, as written in
 * src/lib/projects.ts.
 */
export const SUPPORT_DEMO_PROJECT = "Knaut";

export const supportContent: Record<Language, SupportContent> = {
  it: {
    seo: {
      title: "Sostenete la ricerca | Arras Industries",
      description:
        "Donazioni a sostegno della ricerca aperta su blockchain e DLT: pubblicazioni scientifiche, codice open source e demo pubbliche.",
    },
    hero: { title: "Sostenete la ricerca aperta." },
    outputs: {
      heading: "Cosa sostenete",
      link: "Pubblicazioni e progetti nel portfolio",
      items: [
        {
          count: "publications",
          title: "pubblicazioni scientifiche",
          text: "Uscite su rivista, in atti di conferenze e workshop e in un volume. L'elenco completo è nel portfolio.",
          to: "/portfolio#pubblicazioni",
          linkLabel: "Pubblicazioni",
        },
        {
          count: "openSourceProjects",
          title: "progetti open source",
          text: "Il codice è pubblico su GitHub.",
          to: "/portfolio#ricerca",
          linkLabel: "Progetti",
        },
        {
          title: "Demo pubblica di Knaut",
          text: "È online e chiunque può provarla.",
          linkLabel: "Demo di Knaut",
        },
      ],
    },
    terms: {
      heading: "Come funzionano le donazioni",
      rows: [
        {
          label: "A chi vanno",
          text: "Le donazioni vanno al conto di Arras Industries e sono destinate all'attività di ricerca, non alle singole persone del team.",
        },
        {
          label: "Condizioni",
          text: "Sono donazioni libere: non pagano un servizio, non danno diritto a fattura e non danno priorità o condizioni diverse nei progetti con i clienti.",
        },
      ],
      contact: {
        label: "Progetti con lo studio",
        before: "Per lavorare con lo studio a un progetto, scriveteci dalla pagina ",
        link: "Contatti",
        after: ".",
      },
    },
  },
  en: {
    seo: {
      title: "Support our research | Arras Industries",
      description:
        "Donations supporting open research on blockchain and DLT: research publications, open-source code and public demos.",
    },
    hero: { title: "Support open research." },
    outputs: {
      heading: "What you support",
      link: "Publications and projects in the portfolio",
      items: [
        {
          count: "publications",
          title: "research publications",
          text: "Published in a journal, in conference and workshop proceedings and in a book. The full list is in the portfolio.",
          to: "/portfolio#pubblicazioni",
          linkLabel: "Publications",
        },
        {
          count: "openSourceProjects",
          title: "open-source projects",
          text: "The code is public on GitHub.",
          to: "/portfolio#ricerca",
          linkLabel: "Projects",
        },
        {
          title: "Public Knaut demo",
          text: "It is online and anyone can try it.",
          linkLabel: "Knaut demo",
        },
      ],
    },
    terms: {
      heading: "How donations work",
      rows: [
        {
          label: "Who receives them",
          text: "Donations go to the Arras Industries account and are meant for the research work, not for individual members of the team.",
        },
        {
          label: "Terms",
          text: "They are voluntary gifts: they do not pay for a service, they do not come with an invoice, and they give no priority or different terms in client projects.",
        },
      ],
      contact: {
        label: "Projects with the studio",
        before: "To work with the studio on a project, write to us instead. ",
        link: "Go to the contact form",
        after: "",
      },
    },
  },
};
