/** Copy of the /gestionali page, one typed object per language. */
import type { ServicePage } from "./servicePage";

export const gestionaliPage: ServicePage = {
  path: "/gestionali",
  it: {
    seo: {
      title: "Software gestionale su misura per PMI | Arras Industries",
      description:
        "Gestionali su misura per PMI: ordini, magazzino, turni, clienti e report in un unico strumento, con una prima versione utilizzabile in 2-6 settimane.",
      serviceName: "Software gestionale su misura",
      serviceDescription:
        "Sviluppo di gestionali su misura per PMI: ordini, magazzino, turni, clienti e report in un unico strumento.",
      serviceType: "Sviluppo software gestionale",
    },
    hero: {
      breadcrumb: "Gestionali",
      title: "Un gestionale costruito attorno al\u00a0modo in cui lavorate.",
      subtitle:
        "Ordini, magazzino, turni, clienti e report raccolti in un unico strumento, collegato ai programmi che usate già.",
    },
    facts: [
      "Prima versione utilizzabile in 2-6 settimane",
      "Preventivo con prezzo fisso per ogni fase",
      "Ruoli, permessi, registro delle operazioni e backup compresi",
    ],
    sections: {
      fit: {
        heading: "Quando conviene un gestionale su misura",
        body: "Quando il team passa ore a copiare dati da un foglio all'altro, le informazioni stanno in tre posti diversi e ognuno segue una procedura sua, di solito manca uno strumento pensato per quel lavoro.\n\nPrima di scrivere codice ci sediamo con chi fa il lavoro ogni giorno e guardiamo come procede oggi un ordine, un turno o una consegna, dove si blocca e quali eccezioni capitano nella pratica.\n\nNe ricaviamo un piano con poche priorità, che comprende solo i moduli che tolgono lavoro manuale al team.",
      },
      scope: {
        heading: "Cosa costruiamo",
        body: "Di solito si parte da ordini, magazzino, turni e report. Il gestionale si collega agli strumenti che usate già, come POS, fatturazione, email, calendari ed export per il commercialista.\n\nRuoli e permessi, registro delle operazioni e backup automatici fanno parte del progetto fin dalla prima versione e sono compresi nel preventivo. Alla consegna trovate il software in produzione, la documentazione e una formazione per le persone che lo useranno.",
      },
      measure: {
        heading: "Come capiamo se funziona",
        body: "Scegliamo insieme pochi numeri da tenere sotto controllo, come le ore spese in attività manuali, gli errori di inserimento e il tempo medio per evadere un ordine.\n\nDopo l'avvio li confrontiamo con la situazione di partenza. Le modifiche successive si decidono guardando questi dati.",
      },
    },
    people: {
      heading: "Parlate direttamente con chi scrive il codice.",
      teamLink: "Il nostro team",
    },
    process: {
      title: "Come lavoriamo",
      steps: [
        {
          title: "Analisi",
          desc: "Passiamo del tempo con chi gestisce ogni giorno ordini, turni e magazzino, per capire quali passaggi rallentano il lavoro e cosa deve fare il gestionale.",
          deliverable: "Mappa dei processi e preventivo",
        },
        {
          title: "Prima versione",
          desc: "Costruiamo i flussi principali e il team inizia a usarli su dati veri, segnalandoci cosa cambiare.",
          deliverable: "Gestionale funzionante da provare",
        },
        {
          title: "Messa in produzione",
          desc: "Impostiamo ruoli, permessi e backup, colleghiamo gli strumenti che usate già e formiamo il personale.",
          deliverable: "Software in uso e formazione",
        },
        {
          title: "Assistenza",
          desc: "Correggiamo gli errori, aggiorniamo il software e aggiungiamo le funzioni che vi servono.",
          deliverable: "Manutenzione e nuove funzioni",
        },
      ],
    },
    useCases: {
      title: "Esempi per settore",
      items: [
        {
          title: "Ristoranti e locali",
          description:
            "Prenotazioni, turni del personale, scorte e ordini ai fornitori in un unico pannello.",
        },
        {
          title: "Studi professionali",
          description:
            "Agenda condivisa, anagrafica clienti, fatture e documenti, con accessi diversi per ruolo.",
        },
        {
          title: "Negozi",
          description:
            "Giacenze aggiornate a ogni vendita, collegamento con il POS, programma fedeltà e report delle vendite.",
        },
        {
          title: "Logistica e magazzini",
          description:
            "Stato delle spedizioni, scorte, riordini automatici e un pannello per chi coordina il lavoro.",
        },
        {
          title: "Artigiani e produttori",
          description: "Commesse, preventivi e stato di avanzamento dei lavori.",
        },
        {
          title: "Servizi e consulenza",
          description:
            "Ore lavorate, progetti, fatturazione a consuntivo e anagrafica clienti.",
        },
      ],
    },
    faq: {
      title: "Domande frequenti sui gestionali",
      subtitle: "Le domande che ci fanno più spesso prima di iniziare un progetto.",
      items: [
        {
          title: "Quanto costa un gestionale su misura?",
          content:
            "Dipende dalla complessità. Dopo una call gratuita vi mandiamo un preventivo dettagliato, con un prezzo fisso per ogni fase.",
        },
        {
          title: "Si può collegare al POS o all'ERP che usiamo già?",
          content:
            "Di solito sì, se il POS o l'ERP mettono a disposizione un'API. Lo verifichiamo durante l'analisi. Lo stesso vale per fatturazione, email e calendari.",
        },
        {
          title: "Quanto tempo serve per avere il gestionale funzionante?",
          content:
            "Una prima versione utilizzabile è pronta in 2-6 settimane, a seconda della complessità. Da lì il team la usa e noi la miglioriamo in base all'uso reale.",
        },
        {
          title: "Chi gestisce la manutenzione?",
          content:
            "Possiamo occuparci noi della manutenzione, con monitoraggio continuo, oppure consegnarvi il progetto con documentazione e formazione perché lo gestisca il vostro team.",
        },
        {
          title: "Cosa succede se smettiamo di lavorare insieme?",
          content:
            "Il codice è documentato e gli accessi a server e servizi sono intestati a voi: potete affidare il gestionale a un altro fornitore o al vostro team in qualsiasi momento.",
        },
        {
          title: "Si usa anche dal telefono?",
          content:
            "Sì, i gestionali che sviluppiamo si adattano allo schermo e si usano da computer, tablet e smartphone.",
        },
      ],
    },
    cta: {
      title: "Parliamo del vostro gestionale.",
      subtitle:
        "In 20 minuti capiamo come lavorate oggi, quali strumenti usate e da dove conviene partire.",
    },
  },
  en: {
    seo: {
      title: "Custom business software for SMEs | Arras Industries",
      description:
        "We build custom business software for SMEs: orders, stock, shifts, customers and reports in one tool, with a first usable version in 2-6 weeks.",
      serviceName: "Custom business software",
      serviceDescription:
        "Custom business software for SMEs with repetitive processes and scattered data.",
      serviceType: "Business software development",
    },
    hero: {
      breadcrumb: "Business software",
      title: "Business software built around the way you work.",
      subtitle:
        "Orders, stock, shifts, customers and reports in a single tool, connected to the software you already use.",
    },
    facts: [
      "First usable version in 2-6 weeks",
      "Quote with a fixed price for each phase",
      "Roles, permissions, activity log and backups included",
    ],
    sections: {
      fit: {
        heading: "When custom software makes sense",
        body: "If your team spends hours copying data between spreadsheets, the same information lives in three places and everyone has their own way of doing things, you probably need a tool built for that work.\n\nBefore writing any code we sit down with the people who do the work every day and look at how an order, a shift or a delivery is handled today, where it gets stuck and which exceptions come up in practice.\n\nThe result is a short plan covering only the modules that take manual work off your team.",
      },
      scope: {
        heading: "What we build",
        body: "We usually start with orders, stock, shifts and reports. The software connects to the tools you already use, such as POS, invoicing, email, calendars and exports for your accountant.\n\nRoles and permissions, an activity log and automatic backups are part of the project from the first version and are included in the quote. At handover you get the software in production, documentation and training for the people who will use it.",
      },
      measure: {
        heading: "How we know it works",
        body: "We agree with you on a few numbers to watch, such as hours spent on manual tasks, data-entry errors and the average time to process an order.\n\nAfter go-live we compare them with the starting point and use the result to decide what to change next.",
      },
    },
    people: {
      heading: "You talk directly to the people who write the code.",
      teamLink: "Meet the team",
    },
    process: {
      title: "How we work",
      steps: [
        {
          title: "Analysis",
          desc: "We map how orders, shifts and stock are handled today, with the people who handle them, and note which steps slow the work down.",
          deliverable: "Process map and quote",
        },
        {
          title: "First version",
          desc: "We build the main workflows and your team starts using them on real data and tells us what to change.",
          deliverable: "Working software to try out",
        },
        {
          title: "Go-live",
          desc: "We set up roles, permissions and backups, connect your existing tools and train your staff.",
          deliverable: "Software in use and training",
        },
        {
          title: "Support",
          desc: "We fix bugs, update the software and add the features you need.",
          deliverable: "Maintenance and new features",
        },
      ],
    },
    useCases: {
      title: "Examples by sector",
      items: [
        {
          title: "Restaurants and bars",
          description: "Bookings, staff shifts, stock and supplier orders on one screen.",
        },
        {
          title: "Professional practices",
          description:
            "Shared diary, client records, invoicing and documents, with access set by role.",
        },
        {
          title: "Shops and retail",
          description: "Live stock levels, POS integration, loyalty schemes and sales reports.",
        },
        {
          title: "Logistics and warehouses",
          description:
            "Shipment tracking, stock control, automatic reorders and operations dashboards.",
        },
        {
          title: "Trades and small manufacturers",
          description: "Job orders, quotes and progress tracking.",
        },
        {
          title: "Services and consulting",
          description:
            "Timesheets, project tracking, invoicing for time spent and client records.",
        },
      ],
    },
    faq: {
      title: "Questions about custom software",
      subtitle: "The questions we are asked most often before a project starts.",
      items: [
        {
          title: "How much does custom business software cost?",
          content:
            "We quote after a free call, once we understand what you need. The quote is detailed and gives a fixed price for each phase.",
        },
        {
          title: "Can it connect to the POS or ERP we already use?",
          content:
            "Usually yes, as long as the POS or ERP offers an API. We check this during the analysis. The same goes for the invoicing systems, email and calendars you already use.",
        },
        {
          title: "How long until the software is ready?",
          content:
            "A first usable version is ready in 2-6 weeks, depending on complexity. Your team starts using it and we improve it based on real use.",
        },
        {
          title: "Who handles maintenance?",
          content:
            "We can take care of maintenance with ongoing monitoring, or hand the project over with documentation and training so your team can run it.",
        },
        {
          title: "What happens if we stop working together?",
          content:
            "The code is documented and the server and service accounts are registered in your name: you can hand the software over to another supplier or to your own team at any time.",
        },
        {
          title: "Does it work on a phone?",
          content:
            "Yes, the software we build adapts to the screen and works on a computer, a tablet or a phone.",
        },
      ],
    },
    cta: {
      title: "Let's talk about your software.",
      subtitle:
        "In 20 minutes we learn how you work today, which tools you use and where to start.",
    },
  },
};
