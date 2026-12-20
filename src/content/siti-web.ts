/** Copy of the /siti-web page, one typed object per language. */
import type { ServicePage } from "./servicePage";

/** The client website shown as proof, named as in src/lib/projects.ts. */
const PROOF_WORK = ["Molinazzo"];

export const sitiWebPage: ServicePage = {
  path: "/siti-web",
  it: {
    seo: {
      title: "Siti web per aziende e PMI | Arras Industries",
      description:
        "Siti web per aziende e PMI, veloci e impostati per la SEO tecnica, con moduli di contatto e statistiche di visita configurati prima della pubblicazione.",
      serviceName: "Siti web per aziende",
      serviceDescription:
        "Siti web per aziende e PMI, con SEO tecnica, moduli di contatto e statistiche di visita configurati prima della pubblicazione.",
      serviceType: "Sviluppo siti web",
    },
    hero: {
      breadcrumb: "Siti web",
      title: "Siti web pensati per portarvi contatti e\u00a0richieste di preventivo.",
      subtitle:
        "Realizziamo siti veloci, impostati per la SEO tecnica e con moduli di contatto e statistiche di visita già configurati.",
    },
    facts: [
      "Di solito online in 3-5 settimane",
      "Preventivo con prezzo fisso per ogni fase",
      "SEO tecnica, statistiche di visita e moduli configurati prima della pubblicazione",
    ],
    sections: {
      fit: {
        heading: "A cosa serve il sito",
        body: "La prima decisione è cosa deve portare il sito: richieste di preventivo, prenotazioni o contatti.\n\nPoi definiamo a chi vi rivolgete, cosa cercano su Google e quali contenuti servono. Da qui ricaviamo la struttura delle pagine.",
      },
      scope: {
        heading: "Cosa comprende il sito",
        body: "Il sito funziona su telefono e computer. Le pagine dei servizi sono costruite sulle ricerche dei vostri clienti e contengono ciò che serve a Google per leggerle: titoli e descrizioni, sitemap, dati strutturati.\n\nI moduli di contatto e le statistiche di visita sono configurati prima della pubblicazione, così vedete da subito quante richieste arrivano e da dove. Se fate campagne pubblicitarie aggiungiamo pagine di atterraggio dedicate.\n\nPrima di mettere il sito online misuriamo i tempi di caricamento con i Core Web Vitals, gli indicatori di velocità usati da Google.",
      },
      measure: {
        heading: "Come misuriamo i risultati",
        body: "Teniamo sotto controllo tre numeri: le visite da Google sulle ricerche che vi interessano, le richieste ricevute e la qualità dei contatti.\n\nConfrontiamo questi numeri prima e dopo la pubblicazione, su periodi simili, per decidere dove intervenire.",
      },
    },
    proof: {
      heading: "Un sito che abbiamo realizzato",
      work: PROOF_WORK,
      featured: true,
    },
    process: {
      title: "Come lavoriamo",
      steps: [
        {
          title: "Analisi",
          desc: "Definiamo gli obiettivi del sito e la struttura delle pagine.",
          deliverable: "Struttura delle pagine e preventivo",
        },
        {
          title: "Design e sviluppo",
          desc: "Disegniamo e sviluppiamo le pagine su un sito di prova, dove potete seguire il lavoro.",
          deliverable: "Sito di prova da rivedere",
        },
        {
          title: "Pubblicazione",
          desc: "Controlliamo velocità e SEO tecnica, colleghiamo statistiche di visita e moduli di contatto e mettiamo il sito online.",
          deliverable: "Sito online, con le statistiche di visita attive",
        },
        {
          title: "Assistenza",
          desc: "Aggiorniamo contenuti e pagine e guardiamo i dati per capire cosa migliorare.",
          deliverable: "Aggiornamenti e assistenza",
        },
      ],
    },
    useCases: {
      title: "Esempi per tipo di attività",
      items: [
        {
          title: "Attività locali",
          description:
            "Per ristoranti, negozi e studi professionali: un sito che porta prenotazioni e contatti da chi cerca nella vostra zona.",
        },
        {
          title: "Aziende B2B",
          description:
            "Siti con moduli di richiesta, casi di studio e pagine di atterraggio per le campagne commerciali.",
        },
        {
          title: "Professionisti",
          description: "Portfolio online e sistema di prenotazione degli appuntamenti.",
        },
        {
          title: "Startup e nuovi brand",
          description:
            "Sito, SEO tecnica e statistiche di visita pronti per il lancio di un nuovo marchio.",
        },
        {
          title: "Piccoli negozi online",
          description:
            "Catalogo prodotti, carrello e pagamenti integrati per chi vende online un numero contenuto di articoli.",
        },
        {
          title: "Associazioni ed enti non profit",
          description:
            "Siti informativi con moduli di iscrizione, calendario degli eventi e raccolta fondi.",
        },
      ],
    },
    faq: {
      title: "Domande frequenti sui siti web",
      subtitle: "Le domande che ci fanno più spesso su costi, tempi e gestione del sito.",
      items: [
        {
          title: "Quanto costa un sito web professionale?",
          content:
            "Il prezzo dipende dagli obiettivi e dalle dimensioni del sito. Dopo una call gratuita vi mandiamo un preventivo dettagliato, con un prezzo fisso per ciascuna fase.",
        },
        {
          title: "Il sito sarà ottimizzato per Google?",
          content:
            "Sì. Ogni sito comprende la SEO tecnica: pagine leggibili dai motori di ricerca, titoli e descrizioni, sitemap, caricamento rapido. I testi sono scritti sulle ricerche del vostro settore.",
        },
        {
          title: "Possiamo aggiornare i contenuti in autonomia?",
          content:
            "Sì, costruiamo siti con sezioni modificabili e vi diamo formazione e documentazione per aggiornare testi e immagini da soli.",
        },
        {
          title: "Quanto tempo serve per il lancio?",
          content:
            "Di solito servono 3-5 settimane: una di analisi e 2-4 di design e sviluppo. Un semplice sito vetrina richiede meno tempo.",
        },
        {
          title: "Hosting e dominio sono compresi?",
          content:
            "Possiamo aiutarvi a sceglierli e a configurarli; come gestirli lo concordiamo nel preventivo.",
        },
      ],
    },
    cta: {
      title: "Progettiamo il vostro sito.",
      subtitle: "In 20 minuti capiamo cosa vi serve e in che tempi.",
    },
  },
  en: {
    seo: {
      title: "Business website design and development | Arras Industries",
      description:
        "We build fast websites for businesses and SMEs, with technical SEO, contact forms and analytics set up before launch.",
      serviceName: "Website design and development",
      serviceDescription:
        "Websites for businesses and SMEs, with technical SEO, contact forms and analytics set up before launch.",
      serviceType: "Website development",
    },
    hero: {
      breadcrumb: "Websites",
      title: "Websites built to bring in enquiries and quote requests.",
      subtitle:
        "We build fast websites with technical SEO, contact forms and analytics already set up.",
    },
    facts: [
      "Usually live in 3-5 weeks",
      "Quote with a fixed price for each phase",
      "Technical SEO, analytics and forms set up before launch",
    ],
    sections: {
      fit: {
        heading: "What the website is for",
        body: "The first decision is what the site should bring in: quote requests, bookings or enquiries.\n\nWe then work out who your customers are, what they search for on Google and which content they need. That gives us the page structure.",
      },
      scope: {
        heading: "What is included",
        body: "A site that works on phones and computers. The service pages are built around what your customers search for, and the site carries what Google needs to read it: titles and descriptions, a sitemap and structured data.\n\nContact forms and analytics are set up before launch, so you can see from the start how many enquiries arrive and where they come from. If you run advertising campaigns we add dedicated landing pages.\n\nWe measure loading times on the finished site before it goes live, using Core Web Vitals, the speed indicators Google uses.",
      },
      measure: {
        heading: "How we measure results",
        body: "We track three numbers: visits from Google for the searches that matter to you, the enquiries received and the quality of those enquiries.\n\nWe compare these numbers before and after launch, over similar periods, to decide where to make changes.",
      },
    },
    proof: {
      heading: "A website we built",
      work: PROOF_WORK,
      featured: true,
    },
    process: {
      title: "How we work",
      steps: [
        {
          title: "Analysis",
          desc: "We agree the site's goals and the page structure.",
          deliverable: "Page structure and quote",
        },
        {
          title: "Design and build",
          desc: "We design and build the pages on a preview site, where you can follow the work.",
          deliverable: "Preview site to review",
        },
        {
          title: "Launch",
          desc: "We check speed and technical SEO, connect analytics and contact forms, and put the site live.",
          deliverable: "Live site with analytics running",
        },
        {
          title: "Support",
          desc: "We update content and pages and look at the data to see what to improve.",
          deliverable: "Updates and support",
        },
      ],
    },
    useCases: {
      title: "Examples by type of business",
      items: [
        {
          title: "Local businesses",
          description:
            "For restaurants, shops and professional practices: a site that brings in bookings and enquiries from people searching in your area.",
        },
        {
          title: "B2B companies",
          description:
            "Sites with enquiry forms, case studies and landing pages for sales campaigns.",
        },
        {
          title: "Professionals",
          description: "An online portfolio and an appointment booking system.",
        },
        {
          title: "Startups and new brands",
          description: "Website, technical SEO and analytics ready for a new brand launch.",
        },
        {
          title: "Small online shops",
          description:
            "Product catalogue, basket and integrated payments for businesses selling a small range of items online.",
        },
        {
          title: "Associations and non-profits",
          description:
            "Information sites with sign-up forms, an events calendar and fundraising.",
        },
      ],
    },
    faq: {
      title: "Questions about websites",
      subtitle:
        "The questions we are asked most often about the cost, timing and upkeep of a site.",
      items: [
        {
          title: "How much does a professional website cost?",
          content:
            "The price depends on the goals and size of the site. After a free call we send a detailed quote with a fixed price for each phase.",
        },
        {
          title: "Will the site be optimized for Google?",
          content:
            "Yes. Every site includes technical SEO: pages that search engines can read, titles and descriptions, a sitemap and fast loading. The copy is written around the searches in your sector.",
        },
        {
          title: "Can we update the content ourselves?",
          content:
            "Yes, we build sites with editable sections and give you training and documentation so you can update text and images on your own.",
        },
        {
          title: "How long until launch?",
          content:
            "It usually takes 3-5 weeks: one for analysis and 2-4 for design and build. A simple brochure site takes less.",
        },
        {
          title: "Are hosting and the domain included?",
          content:
            "We can help you choose and set them up; how they are managed is agreed in the quote.",
        },
      ],
    },
    cta: {
      title: "Let's plan your website.",
      subtitle: "In 20 minutes we work out what you need and by when.",
    },
  },
};
