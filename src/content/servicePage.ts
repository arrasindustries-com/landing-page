/** Types and shared labels of the three service pages. */
import type { Language } from "@/lib/translations";
import type { RoutePath } from "@/seo/routePaths";

/** A long-form section: a heading and paragraphs separated by a blank line. */
export interface ServiceSection {
  heading: string;
  body: string;
}

/** One phase of the process table. */
export interface ServiceStep {
  title: string;
  desc: string;
  deliverable: string;
}

/**
 * Work and papers that back the service. Projects are named as in
 * src/lib/projects.ts and papers by DOI as in src/lib/publications.ts, so
 * the block never depends on the order of those lists.
 */
export interface ServiceProof {
  heading: string;
  /** Names of the projects or websites shown, in order. */
  work: string[];
  /** Show the work as one large entry with its screenshot instead of rows. */
  featured?: boolean;
  /** DOIs of the papers listed under the work. */
  paperDois?: string[];
}

/** Copy of one service page in one language. */
export interface ServiceCopy {
  seo: {
    title: string;
    description: string;
    /** Name, description and type of the schema.org Service node. */
    serviceName: string;
    serviceDescription: string;
    serviceType: string;
  };
  hero: {
    /** Short service name shown in the breadcrumb above the title. */
    breadcrumb: string;
    title: string;
    subtitle: string;
  };
  /** Three short facts ruled under the hero. */
  facts: string[];
  sections: {
    /** When the service is the right choice. */
    fit: ServiceSection;
    /** What is built or delivered. */
    scope: ServiceSection;
    /** How the result is assessed. Shown after the process table. */
    measure: ServiceSection;
  };
  proof?: ServiceProof;
  /** Block that shows the people of the studio, for a page with no work to show yet. */
  people?: { heading: string; teamLink: string };
  process: { title: string; steps: ServiceStep[] };
  useCases: {
    title: string;
    items: Array<{ title: string; description: string }>;
  };
  faq: {
    title: string;
    subtitle: string;
    items: Array<{ title: string; content: string }>;
  };
  /** Text of the band above the footer; the button label is shared. */
  cta: { title: string; subtitle: string };
}

/** A service page: its route data and its copy in both languages. */
export interface ServicePage extends Record<Language, ServiceCopy> {
  /** Route the page is served at. */
  path: RoutePath;
}

/** Labels shared by the three service pages. */
export interface ServiceLabels {
  /** Breadcrumb link back to the services list on the home page. */
  services: string;
  /** Accessible name of the breadcrumb above the title. */
  breadcrumb: string;
  /** Accessible name of the fact row under the hero. */
  facts: string;
  processColumns: { phase: string; work: string; deliverable: string };
  /** Caption of the links column in a proof row. */
  links: string;
  repository: string;
  demo: string;
  /** Caption of the paper list in the proof block. */
  papers: string;
  allPapers: string;
}

/** Route and anchor of the services list. */
export const SERVICES_INDEX_HREF = "/#servizi";

/** Route and anchor of the publication list. */
export const PUBLICATIONS_HREF = "/portfolio#pubblicazioni";

export const serviceLabels: Record<Language, ServiceLabels> = {
  it: {
    services: "Servizi",
    breadcrumb: "Percorso",
    facts: "In breve",
    processColumns: { phase: "Fase", work: "Cosa facciamo", deliverable: "Cosa ricevete" },
    links: "Collegamenti",
    repository: "Codice",
    demo: "Demo",
    papers: "Pubblicazioni collegate",
    allPapers: "Tutte le pubblicazioni",
  },
  en: {
    services: "Services",
    breadcrumb: "Breadcrumb",
    facts: "At a glance",
    processColumns: { phase: "Phase", work: "What we do", deliverable: "What you get" },
    links: "Links",
    repository: "Code",
    demo: "Demo",
    papers: "Related papers",
    allPapers: "All publications",
  },
};
