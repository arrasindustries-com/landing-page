/** Copy of the home page, one typed object per language. */
import type { Language } from "@/lib/translations";

import type { WorkCount } from "@/lib/counts";

export interface HomeContent {
  seo: { title: string; description: string; serviceTypes: string[] };
  hero: { title: string; lead: string; secondary: string };
  /** Statements under the hero, each linking to the page that proves it. */
  evidence: {
    label: string;
    items: Array<{
      /** Fixed figure printed before the text. */
      figure?: string;
      /** Figure counted from the data files instead. */
      count?: WorkCount;
      text: string;
      to: string;
      proof: string;
    }>;
  };
  services: {
    heading: string;
    /** Caption of the column that describes the situation the service answers. */
    typicalCase: string;
    includes: string;
    items: Array<{ href: string; title: string; subtitle: string; points: string[] }>;
  };
  work: {
    heading: string;
    aside: string;
    link: string;
    /** Names of the projects shown, in order, as written in src/lib/projects.ts. */
    featured: string[];
  };
  whyUs: {
    heading: string;
    line: string;
    teamLink: string;
    reasons: Array<{ title: string; desc: string }>;
  };
  method: {
    heading: string;
    aside: string;
    columns: { phase: string; work: string; deliverable: string };
    steps: Array<{ title: string; desc: string; deliverable: string }>;
  };
}

const FEATURED_WORK = ["Molinazzo", "Knaut", "DAO Portal"];

export const homeContent: Record<Language, HomeContent> = {
  it: {
    seo: {
      title: "Arras Industries | Gestionali su misura, siti web e blockchain",
      description:
        "Studio di ingegneria software: gestionali su misura, siti web e integrazioni blockchain per PMI, dall'analisi all'assistenza dopo il rilascio.",
      serviceTypes: [
        "Sviluppo software gestionale",
        "Sviluppo siti web",
        "Integrazioni Web3",
      ],
    },
    hero: {
      title: "Tre ingegneri che progettano e scrivono il software della vostra azienda.",
      lead: "Sviluppiamo gestionali su misura, siti web e integrazioni blockchain per piccole e medie imprese. Chi raccoglie le vostre richieste è chi scrive il codice.",
      secondary: "Guardate i progetti",
    },
    evidence: {
      label: "Titoli e risultati dello studio",
      items: [
        {
          figure: "PhD",
          text: "in blockchain e DLT",
          to: "/about",
          proof: "Il team",
        },
        {
          figure: "2",
          text: "lauree magistrali in cybersecurity",
          to: "/about",
          proof: "Il team",
        },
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
    services: {
      heading: "Cosa sviluppiamo, con lo stesso metodo.",
      typicalCase: "Caso tipico",
      includes: "Comprende",
      items: [
        {
          href: "/gestionali",
          title: "Gestionali e automazioni",
          subtitle:
            "Lavorate tra fogli Excel ed email e inserite gli stessi dati più volte.",
          points: [
            "Ordini, magazzino, turni e clienti raccolti in un unico pannello.",
            "Il gestionale si collega agli strumenti che usate già, come POS, fatturazione ed email.",
            "Ruoli, permessi, registro delle operazioni e backup automatici.",
          ],
        },
        {
          href: "/siti-web",
          title: "Siti web e presenza digitale",
          subtitle: "Vi serve un sito che porti contatti e richieste di preventivo.",
          points: [
            "Siti veloci, con sezioni che potete aggiornare da soli.",
            "SEO tecnica e una struttura delle pagine pensata per le ricerche dei vostri clienti.",
            "Moduli di contatto e statistiche di visita configurati prima della pubblicazione.",
          ],
        },
        {
          href: "/web3",
          title: "Blockchain e Web3",
          subtitle:
            "Dovete dimostrare che un dato o un documento non è stato modificato.",
          points: [
            "Notarizzazione di documenti ed eventi.",
            "Tracciabilità di filiera e di processo.",
            "Smart contract e wallet integrati nei sistemi che avete già.",
          ],
        },
      ],
    },
    work: {
      heading: "Lavori e ricerca",
      aside:
        "Un sito che abbiamo realizzato e i progetti open source dello studio, con il codice pubblico su GitHub.",
      link: "Portfolio e pubblicazioni",
      featured: FEATURED_WORK,
    },
    whyUs: {
      heading: "Parlate direttamente con chi scrive il codice.",
      line: "Seguiamo pochi progetti alla volta.",
      teamLink: "Il nostro team",
      reasons: [
        {
          title: "Nessun intermediario",
          desc: "Dall'analisi all'assistenza avete come riferimento gli ingegneri che progettano e sviluppano il vostro software.",
        },
        {
          title: "Il software resta vostro",
          desc: "Il codice è documentato e gli accessi a server e servizi sono intestati a voi, così potete cambiare fornitore in qualsiasi momento.",
        },
        {
          title: "Sicurezza fin dall'analisi",
          desc: "Alessandro Mozzato e Stefano Leto hanno una laurea magistrale in cybersecurity. I requisiti di sicurezza si definiscono in fase di analisi, prima di scrivere il codice.",
        },
      ],
    },
    method: {
      heading: "Come si svolge un progetto, dall'analisi all'assistenza.",
      aside:
        "Ogni fase si chiude con una consegna. Alla successiva si passa solo quando siete d'accordo.",
      columns: { phase: "Fase", work: "Cosa facciamo", deliverable: "Cosa ricevete" },
      steps: [
        {
          title: "Analisi",
          desc: "Parliamo con le persone che useranno il software, guardiamo come lavorano oggi e mettiamo per iscritto cosa serve e da dove conviene partire.",
          deliverable: "Documento di progetto e preventivo",
        },
        {
          title: "Prima versione",
          desc: "Sviluppiamo prima le funzioni principali e le diamo presto al vostro team, che inizia a usarle e ci segnala cosa cambiare.",
          deliverable: "Software funzionante da provare",
        },
        {
          title: "Messa in produzione",
          desc: "Impostiamo accessi e backup, pubblichiamo il software e spieghiamo al team come usarlo.",
          deliverable: "Documentazione e formazione",
        },
        {
          title: "Assistenza",
          desc: "Dopo il rilascio correggiamo gli errori e sviluppiamo le nuove funzioni che ci chiedete.",
          deliverable: "Manutenzione e aggiornamenti",
        },
      ],
    },
  },
  en: {
    seo: {
      title: "Arras Industries | Custom business software, websites and Web3",
      description:
        "Software engineering studio: custom business software, websites and blockchain integrations for SMEs, from analysis to support after release.",
      serviceTypes: [
        "Business software development",
        "Website development",
        "Web3 integrations",
      ],
    },
    hero: {
      title: "Three engineers who design and write the software your company runs on.",
      lead: "We build custom business software, websites and blockchain integrations for small and medium-sized businesses. The person who takes your requests is the one who writes the code.",
      secondary: "See our work",
    },
    evidence: {
      label: "The studio's qualifications and results",
      items: [
        {
          figure: "PhD",
          text: "in blockchain and DLT",
          to: "/about",
          proof: "The team",
        },
        {
          figure: "2",
          text: "master's degrees in cybersecurity",
          to: "/about",
          proof: "The team",
        },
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
    services: {
      heading: "What we build, always with the same method.",
      typicalCase: "Typical case",
      includes: "Includes",
      items: [
        {
          href: "/gestionali",
          title: "Business software and automation",
          subtitle:
            "You work across spreadsheets and email and enter the same data more than once.",
          points: [
            "Orders, stock, shifts and customers in one place.",
            "The software connects to the tools you already use, such as POS, invoicing and email.",
            "Roles, permissions, an activity log and automatic backups.",
          ],
        },
        {
          href: "/siti-web",
          title: "Websites and digital presence",
          subtitle: "You need a website that brings in enquiries and quote requests.",
          points: [
            "Fast sites, with sections you can update yourselves.",
            "Technical SEO and a page structure built around what your customers search for.",
            "Contact forms and analytics set up before launch.",
          ],
        },
        {
          href: "/web3",
          title: "Blockchain and Web3",
          subtitle:
            "You need to prove that a piece of data or a document has not been changed.",
          points: [
            "Notarization of documents and events.",
            "Supply-chain and process traceability.",
            "Smart contracts and wallets integrated into the systems you already have.",
          ],
        },
      ],
    },
    work: {
      heading: "Work and research",
      aside:
        "A website we built and the studio's open-source projects, with the code published on GitHub.",
      link: "Portfolio and publications",
      featured: FEATURED_WORK,
    },
    whyUs: {
      heading: "You talk directly to the people who write the code.",
      line: "We take on only a few projects at a time.",
      teamLink: "Meet the team",
      reasons: [
        {
          title: "No middlemen",
          desc: "From analysis to support, your point of contact is the engineers who design and build your software.",
        },
        {
          title: "The software stays yours",
          desc: "The code is documented and the server and service accounts are registered in your name, so you can change supplier at any time.",
        },
        {
          title: "Security from the start",
          desc: "Alessandro Mozzato and Stefano Leto hold master's degrees in cybersecurity. Security requirements are defined during analysis, before any code is written.",
        },
      ],
    },
    method: {
      heading: "How a project runs, from analysis to support.",
      aside:
        "Each phase ends with a deliverable. We move on to the next one only when you agree.",
      columns: { phase: "Phase", work: "What we do", deliverable: "What you get" },
      steps: [
        {
          title: "Analysis",
          desc: "We talk to the people who will use the software, look at how they work today and write down what is needed and where it makes sense to start.",
          deliverable: "Project document and quote",
        },
        {
          title: "First version",
          desc: "We build the main features first and hand them to your team early, so they can start using them and tell us what to change.",
          deliverable: "Working software to try out",
        },
        {
          title: "Go-live",
          desc: "We set up access and backups, put the software into production and show your team how to use it.",
          deliverable: "Documentation and training",
        },
        {
          title: "Support",
          desc: "After release we fix bugs and build the new features you ask for.",
          deliverable: "Maintenance and updates",
        },
      ],
    },
  },
};
