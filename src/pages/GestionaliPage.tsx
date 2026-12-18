import { Laptop } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ServicePageLayout, {
  type ServicePageContent,
} from "./ServicePageLayout";

const gestionaliFrames = [
  "/assets/gestionali/Gestionali_1.webp",
  "/assets/gestionali/Gestionali_2.webp",
  "/assets/gestionali/Gestionali_3.webp",
  "/assets/gestionali/Gestionali_4.webp",
  "/assets/gestionali/Gestionali_5.webp",
  "/assets/gestionali/Gestionali_6.webp",
  "/assets/gestionali/Gestionali_7.webp",
  "/assets/gestionali/Gestionali_8.webp",
];

export default function GestionaliPage() {
  const { language } = useLanguage();
  const isIt = language === "it";

  const content: ServicePageContent = {
    seo: {
      titleIt:
        "Software Gestionale su Misura per PMI | Arras Industries",
      titleEn:
        "Custom Management Software for SMBs | Arras Industries",
      descriptionIt:
        "Sviluppiamo gestionali su misura per PMI: ordini, magazzino, turni, clienti e report in un unico strumento, con una prima versione utilizzabile in 2-6 settimane.",
      descriptionEn:
        "We build custom management software for SMBs: orders, inventory, shifts, clients and reports in one tool, with a first usable version in 2-6 weeks.",
      keywordsIt: [
        "software gestionale su misura",
        "gestionale per PMI",
        "software ordini e magazzino",
        "gestione turni personale",
        "automazione processi aziendali",
        "sviluppo software aziendale",
      ],
      keywordsEn: [
        "custom management software",
        "SMB management software",
        "operations workflow software",
        "inventory and order management software",
        "staff scheduling software",
        "business software automation",
        "management software development agency",
      ],
      path: "/gestionali",
      ogImagePath: "/images/og/gestionali.jpg",
      jsonLd: [
        {
          "@type": "Service",
          "@id": "https://arrasindustries.com/gestionali#service",
          name: isIt
            ? "Software Gestionale su Misura"
            : "Custom Management Software",
          description: isIt
            ? "Sviluppo software gestionali personalizzati per PMI con processi ripetitivi e dati sparsi."
            : "Custom management software development for SMBs with repetitive processes and scattered data.",
          provider: {
            "@type": "Organization",
            "@id": "https://arrasindustries.com/#organization",
          },
          serviceType: isIt
            ? "Sviluppo software gestionale"
            : "Management software development",
          areaServed: "IT",
          url: "https://arrasindustries.com/gestionali",
        },
      ],
    },
    hero: {
      icon: <Laptop className="h-4 w-4" />,
      breadcrumb: isIt ? "Gestionali" : "Management software",
      title: isIt
        ? "Un gestionale costruito attorno al modo in cui lavorate."
        : "Management software built around the way you work.",
      subtitle: isIt
        ? "Ordini, magazzino, turni, clienti e report raccolti in un unico strumento, che costruiamo partendo da come lavorate oggi invece di adattare la vostra organizzazione a un prodotto standard."
        : "Orders, inventory, shifts, clients and reports in a single tool, built around the way you already work instead of forcing your organization into a standard product.",
      image: gestionaliFrames[0],
      animationFrames: gestionaliFrames,
    },
    sections: isIt
      ? [
          {
            heading: "Quando conviene un gestionale su misura",
            body: "Quando il team passa ore a copiare dati da un foglio all'altro, le informazioni stanno in tre posti diversi e ognuno segue una procedura sua, di solito manca uno strumento pensato per quel lavoro.\n\nPrima di scrivere codice ci sediamo con chi fa il lavoro ogni giorno e guardiamo come procede oggi un ordine, un turno o una consegna, dove si blocca e quali eccezioni capitano nella pratica.\n\nDa questo lavoro nasce un piano con poche priorità, in cui entrano solo i moduli che tolgono davvero lavoro manuale a qualcuno del team.",
          },
          {
            heading: "Cosa costruiamo",
            body: "Di solito si parte da ordini, magazzino, turni e report, e il gestionale si collega agli strumenti che usate già, come POS, fatturazione, email, calendari ed export per il commercialista.\n\nRuoli e permessi, registro delle operazioni e backup automatici fanno parte del progetto fin dalla prima versione e sono compresi nel preventivo. Alla consegna trovate il software in produzione, la documentazione e una formazione per le persone che lo useranno.\n\nRilasciamo per gradi, partendo da una versione utilizzabile e aggiungendo poi i miglioramenti che emergono dall'uso quotidiano del team.",
          },
          {
            heading: "Come capiamo se funziona",
            body: "Prima del rilascio scegliamo insieme pochi numeri da tenere sotto controllo, come le ore spese in attività manuali, gli errori di inserimento e il tempo medio per evadere un ordine.\n\nDopo l'avvio li confrontiamo con la situazione di partenza, e le modifiche successive si decidono guardando questi dati.",
          },
        ]
      : [
          {
            heading: "When custom software makes sense",
            body: "When your team spends hours copying data between spreadsheets, information lives in three places and everyone follows their own procedure, what is usually missing is a tool designed for that work.\n\nBefore writing any code we sit down with the people who do the work every day and look at how an order, a shift or a delivery moves today, where it gets stuck and which exceptions come up in practice.\n\nThe result is a plan with a few priorities, which includes only the modules that remove manual work from someone on the team.",
          },
          {
            heading: "What we build",
            body: "We usually start with orders, inventory, shifts and reports, and the software connects to the tools you already use, such as POS, invoicing, email, calendars and exports for your accountant.\n\nRoles and permissions, an activity log and automatic backups are part of the project from the first version and are included in the quote. At handover you get the software in production, documentation and training for the people who will use it.\n\nWe release in stages, starting with a usable version and then adding the improvements that come out of your team's daily use.",
          },
          {
            heading: "How we know it works",
            body: "Before release we agree on a few numbers to watch, such as hours spent on manual tasks, data-entry errors and the average time to process an order.\n\nAfter go-live we compare them with the starting point and use that data to decide later changes.",
          },
        ],
    useCases: {
      title: isIt ? "Per chi è pensato" : "Who it's for",
      items: isIt
        ? [
            {
              title: "Ristoranti e locali",
              description:
                "Gestione prenotazioni, turni del personale, scorte di magazzino e ordini fornitori in un unico pannello.",
            },
            {
              title: "Studi professionali",
              description:
                "Agenda condivisa, gestione clienti, fatturazione e documenti con accessi differenziati per ruolo.",
            },
            {
              title: "Retail e negozi",
              description:
                "Inventario in tempo reale, integrazione POS, fidelizzazione clienti e reportistica vendite.",
            },
            {
              title: "Logistica e magazzini",
              description:
                "Tracciamento spedizioni, gestione scorte, ordini automatici e dashboard operative.",
            },
            {
              title: "Artigiani e produttori",
              description:
                "Gestione commesse, preventivi, stato avanzamento lavori e contabilità semplificata.",
            },
            {
              title: "Servizi e consulenza",
              description:
                "Timesheet, gestione progetti, fatturazione a consuntivo e CRM integrato.",
            },
          ]
        : [
            {
              title: "Restaurants & venues",
              description:
                "Booking management, staff shifts, inventory tracking, and supplier orders in a single dashboard.",
            },
            {
              title: "Professional practices",
              description:
                "Shared calendar, client management, invoicing, and documents with role-based access control.",
            },
            {
              title: "Retail & shops",
              description:
                "Real-time inventory, POS integration, customer loyalty, and sales reporting.",
            },
            {
              title: "Logistics & warehouses",
              description:
                "Shipment tracking, stock management, automated orders, and operational dashboards.",
            },
            {
              title: "Artisans & manufacturers",
              description:
                "Job management, quotes, work progress tracking, and simplified accounting.",
            },
            {
              title: "Services & consulting",
              description:
                "Timesheets, project management, time-based invoicing, and integrated CRM.",
            },
          ],
    },
    process: {
      title: isIt ? "Come lavoriamo" : "How we work",
      steps: isIt
        ? [
            {
              number: "01",
              title: "Analisi",
              desc: "Passiamo del tempo con chi gestisce ogni giorno ordini, turni e magazzino, per capire quali passaggi rallentano il lavoro e cosa deve fare il gestionale.",
              deliverable: "Mappa dei processi e preventivo",
            },
            {
              number: "02",
              title: "Prima versione",
              desc: "Costruiamo i flussi principali e il team inizia a usarli su dati veri, così le modifiche partono dai commenti di chi lavora con il gestionale.",
              deliverable: "Gestionale funzionante da provare",
            },
            {
              number: "03",
              title: "Messa in produzione",
              desc: "Impostiamo ruoli, permessi e backup, colleghiamo gli strumenti che usate già e formiamo il personale.",
              deliverable: "Software in uso e formazione",
            },
            {
              number: "04",
              title: "Assistenza",
              desc: "Correggiamo, aggiorniamo e aggiungiamo funzioni quando servono, in base a come il gestionale viene usato.",
              deliverable: "Manutenzione e nuove funzioni",
            },
          ]
        : [
            {
              number: "01",
              title: "Analysis",
              desc: "We spend time with the people who handle orders, shifts and stock every day, to understand which steps slow the work down and what the software needs to do.",
              deliverable: "Process map and quote",
            },
            {
              number: "02",
              title: "First version",
              desc: "We build the main workflows and your team starts using them on real data, so the changes come from the feedback of the people working with the software.",
              deliverable: "Working software to try out",
            },
            {
              number: "03",
              title: "Go-live",
              desc: "We set up roles, permissions and backups, connect the tools you already use and train your staff.",
              deliverable: "Software in use and training",
            },
            {
              number: "04",
              title: "Support",
              desc: "We fix, update and add features when needed, based on how the software is used.",
              deliverable: "Maintenance and new features",
            },
          ],
    },
    faq: {
      title: isIt
        ? "Domande frequenti sui gestionali"
        : "Management software FAQ",
      subtitle: isIt
        ? "Le domande che ci fanno più spesso prima di iniziare un progetto."
        : "The questions we are asked most often before a project starts.",
      items: isIt
        ? [
            {
              title: "Quanto costa un gestionale su misura?",
              content:
                "Dipende dalla complessità: partiamo da una call gratuita per capire le esigenze e poi vi mandiamo un preventivo dettagliato, con un prezzo fisso per ogni fase.",
            },
            {
              title: "Si può collegare al POS o all'ERP che usiamo già?",
              content:
                "Sì, progettiamo il gestionale in modo che si colleghi agli strumenti che già usate, come POS, sistemi di fatturazione, email e calendari, e in generale ai servizi che mettono a disposizione un'API.",
            },
            {
              title: "Quanto tempo serve per avere il gestionale funzionante?",
              content:
                "Una prima versione utilizzabile è pronta in 2-6 settimane, a seconda della complessità, e da lì il team inizia a usarla mentre noi la miglioriamo in base all'uso reale.",
            },
            {
              title: "Chi gestisce la manutenzione?",
              content:
                "Possiamo occuparci noi della manutenzione, con monitoraggio continuo, oppure consegnarvi il progetto con documentazione e formazione, in base a quanto volete essere autonomi.",
            },
            {
              title: "Funziona anche da mobile?",
              content:
                "Sì, i gestionali che sviluppiamo si adattano allo schermo e si usano da computer, tablet e smartphone.",
            },
          ]
        : [
            {
              title: "How much does custom management software cost?",
              content:
                "It depends on complexity: we start with a free call to understand your needs and then send you a detailed quote, with a fixed price for each phase.",
            },
            {
              title: "Can it connect to the POS or ERP we already use?",
              content:
                "Yes, we design the software to connect to the tools you already use, such as POS, invoicing systems, email and calendars, and in general to services that offer an API.",
            },
            {
              title: "How long until the software is ready?",
              content:
                "A first usable version is ready in 2-6 weeks depending on complexity, and your team starts using it while we improve it based on real use.",
            },
            {
              title: "Who handles maintenance?",
              content:
                "We can take care of maintenance with ongoing monitoring, or hand the project over to you with documentation and training, depending on how independent you want to be.",
            },
            {
              title: "Does it work on mobile?",
              content:
                "Yes, the software we build adapts to the screen and works on desktop, tablet and smartphone.",
            },
          ],
    },
    cta: {
      title: isIt
        ? "Parliamo del vostro gestionale."
        : "Let's talk about your software.",
      subtitle: isIt
        ? "In 20 minuti capiamo come lavorate oggi, quali strumenti usate e da dove conviene partire."
        : "In 20 minutes we learn how you work today, which tools you use and where it makes sense to start.",
      buttonText: isIt ? "Prenota una call gratuita" : "Book a free call",
    },
  };

  return <ServicePageLayout content={content} />;
}
