/** Copy of the About page, one typed object per language. */
import type { Language } from "@/lib/translations";

import type { WorkCount } from "@/lib/counts";

export interface AboutContent {
  seo: { title: string; description: string };
  hero: { title: string; lead: string };
  /** Accessible name of the team section. */
  teamLabel: string;
  /** Alt text of a portrait; the person's name is appended. */
  portraitAlt: string;
  principles: {
    heading: string;
    items: Array<{ title: string; desc: string }>;
  };
  /** Ruled links to the lists that back the studio's research claims; the label is printed above them. */
  evidence: {
    label: string;
    items: Array<{ count: WorkCount; text: string; to: string; proof: string }>;
  };
}

export const aboutContent: Record<Language, AboutContent> = {
  it: {
    seo: {
      title: "Chi siamo | Arras Industries",
      description:
        "Tre ingegneri con competenze in architettura software, blockchain e cybersecurity: sviluppiamo gestionali, siti web e integrazioni Web3.",
    },
    hero: {
      title: "Chi siamo e come lavoriamo.",
      lead: "Siamo tre ingegneri: sviluppiamo gestionali, siti web e integrazioni blockchain e seguiamo ogni progetto anche dopo il rilascio.",
    },
    teamLabel: "Il team",
    portraitAlt: "Ritratto di",
    principles: {
      heading: "I principi che seguiamo in ogni progetto.",
      items: [
        {
          title: "Capire il lavoro prima di scrivere codice",
          desc: "Prima di proporre una soluzione parliamo con chi userà il software e guardiamo come lavora oggi.",
        },
        {
          title: "Scelte tecniche che vi spieghiamo",
          desc: "Per ogni scelta tecnica vi diciamo, in parole semplici, cosa usiamo e perché.",
        },
        {
          title: "Software che resta vostro",
          desc: "Il codice è documentato e gli accessi a server e servizi sono intestati a voi, così potete cambiare fornitore in qualsiasi momento.",
        },
      ],
    },
    evidence: {
      label: "Ricerca e open source",
      items: [
        {
          count: "publications",
          text: "pubblicazioni scientifiche",
          to: "/portfolio#pubblicazioni",
          proof: "Elenco",
        },
        {
          count: "openSourceProjects",
          text: "progetti open source",
          to: "/portfolio#ricerca",
          proof: "Elenco",
        },
      ],
    },
  },
  en: {
    seo: {
      title: "About us | Arras Industries",
      description:
        "Three engineers with backgrounds in software architecture, blockchain and cybersecurity. We build custom business software, websites and Web3 integrations.",
    },
    hero: {
      title: "Who we are and how we work.",
      lead: "We are three engineers. We design the software, write it and stay with every project after release.",
    },
    teamLabel: "The team",
    portraitAlt: "Portrait of",
    principles: {
      heading: "The principles we follow on every project.",
      items: [
        {
          title: "Understand the work before writing code",
          desc: "We write a proposal only after seeing how the work is done today, with the people who do it.",
        },
        {
          title: "Technical choices explained in plain language",
          desc: "For each technical choice we tell you what we use and why.",
        },
        {
          title: "Software that stays yours",
          desc: "The code is documented and the server and service accounts are registered in your name, so you can change supplier at any time.",
        },
      ],
    },
    evidence: {
      label: "Research and open source",
      items: [
        {
          count: "publications",
          text: "research publications",
          to: "/portfolio#pubblicazioni",
          proof: "List",
        },
        {
          count: "openSourceProjects",
          text: "open-source projects",
          to: "/portfolio#ricerca",
          proof: "List",
        },
      ],
    },
  },
};
