import { SITE } from "@/config/site";
export type Language = "it" | "en";

/**
 * Shared IT/EN copy read through `useLanguage().t`.
 * Page-specific copy lives in the page components; only strings used by more
 * than one component, or by the header, footer, contact form and donation
 * section, belong here.
 */
export const translations = {
  it: {
    nav: {
      management: "Gestionali",
      websites: "Siti web",
      about: "Chi siamo",
      portfolio: "Portfolio",
      innovation: "Web3",
      support: "Supporto",
      letsTalk: "Parliamone",
    },
    services: {
      services: [
        {
          title: "Gestionale & automazioni",
          subtitle:
            "Per i team che oggi lavorano tra fogli Excel ed email e inseriscono gli stessi dati più volte.",
          points: [
            "Ordini, magazzino, turni e clienti raccolti in un unico pannello.",
            "Il gestionale si collega agli strumenti che usate già, come POS, fatturazione ed email.",
            "Ruoli, permessi, registro delle operazioni e backup sono compresi.",
          ],
        },
        {
          title: "Siti web & presenza digitale",
          subtitle:
            "Per le aziende che vogliono un sito capace di trasformare le visite in richieste concrete di contatto.",
          points: [
            "Siti veloci e curati, che potete aggiornare senza difficoltà.",
            "SEO tecnica e una struttura delle pagine pensata per le ricerche dei vostri clienti.",
            "Moduli di contatto, analytics e tracciamento configurati prima della pubblicazione.",
          ],
        },
        {
          title: "Blockchain / Web3",
          subtitle:
            "Per i processi in cui serve dimostrare che dati e documenti non sono stati modificati.",
          points: [
            "Notarizzazione di documenti ed eventi.",
            "Tracciabilità di filiera e di processo.",
            "Smart contract e wallet integrati nei sistemi che avete già.",
          ],
        },
      ],
    },
    process: {
      steps: [
        {
          number: "01",
          title: "Analisi",
          desc: "Parliamo con le persone che useranno il software, guardiamo come lavorano oggi e mettiamo per iscritto cosa serve e da dove conviene partire.",
          deliverable: "Documento di progetto e preventivo",
        },
        {
          number: "02",
          title: "Prima versione",
          desc: "Sviluppiamo le funzioni principali e le mettiamo presto a disposizione del team, così i commenti arrivano da chi usa il software ogni giorno.",
          deliverable: "Software funzionante da provare",
        },
        {
          number: "03",
          title: "Messa in produzione",
          desc: "Impostiamo accessi e backup, pubblichiamo il software e spieghiamo al team come usarlo.",
          deliverable: "Documentazione e formazione",
        },
        {
          number: "04",
          title: "Assistenza",
          desc: "Restiamo a disposizione per correzioni e nuove funzioni, che decidiamo insieme in base a come il software viene usato.",
          deliverable: "Manutenzione e aggiornamenti",
        },
      ],
    },
    contact: {
      title: "Raccontateci il vostro progetto.",
      subtitle:
        "In una call gratuita di 20 minuti ci spiegate di cosa avete bisogno, e vi diciamo con franchezza se e come possiamo aiutarvi.",
      responseTime: "Rispondiamo entro 1-2 giorni lavorativi.",
      formLabels: {
        name: "Nome",
        activity: "Azienda o settore",
        contact: "Email o telefono",
        objective: "Di cosa avete bisogno?",
      },
      formPlaceholders: {
        name: "Mario Rossi",
        activity: "Per esempio studio tecnico, ristorante, e-commerce",
        contact: "nome@azienda.it",
        objective:
          "Per esempio: oggi gestiamo ordini e magazzino su Excel e vorremmo un gestionale collegato al sito",
      },
      evaluate: "Prenota una call gratuita",
    },
    footer: {
      description:
        "Arras Industries è uno studio di ingegneria software che progetta e sviluppa gestionali, siti web e integrazioni blockchain per aziende.",
      copyright: "© {year} Arras Industries",
      sections: "Sezioni",
      contacts: "Contatti",
      email: SITE.email,
      phone: SITE.phoneDisplay,
      location: "Italia, lavoriamo da remoto",
    },
    support: {
      title: "Come sostenere la nostra ricerca",
      subtitle:
        "Dedichiamo una parte del nostro tempo a prototipi e progetti open source, e se il nostro lavoro vi è utile potete contribuire con una donazione.",
      amount: "Importo",
      network: "Rete",
      sendMetaMask: "Invia con wallet",
      sendPayPal: "Dona con PayPal",
      selectedNetwork: "Rete selezionata",
      paypalCurrency: "Con PayPal l'importo viene inviato in euro.",
      transparency: "Trasparenza",
      transparencyDesc:
        "Le donazioni in criptovaluta sono pubbliche e verificabili sulla blockchain, mentre quelle via PayPal restano private.",
      destinationWallet: "Indirizzi on-chain",
      errors: {
        noMetaMask:
          "Non abbiamo trovato un wallet nel browser. Se usate MetaMask, installate l'estensione e riprovate.",
        invalidAmount: "Inserite un importo valido.",
        txSent: "Transazione inviata. Grazie per il vostro sostegno.",
        txFailed: "La transazione è stata annullata o non è andata a buon fine.",
        networkAdd: "Non è stato possibile aggiungere la rete selezionata.",
        networkSwitch: "Il cambio di rete è stato annullato.",
        paypalConfig: "Le donazioni via PayPal non sono disponibili al momento.",
        paypalRedirect:
          "PayPal si è aperto in una nuova scheda, dove potete completare il pagamento.",
        paypalBlocked:
          "Il browser ha bloccato la finestra di PayPal. Consentite i popup per questo sito e riprovate.",
      },
    },
  },
  en: {
    nav: {
      management: "Management",
      websites: "Websites",
      about: "About us",
      portfolio: "Portfolio",
      innovation: "Web3",
      support: "Support",
      letsTalk: "Let's talk",
    },
    services: {
      services: [
        {
          title: "Management & automation",
          subtitle:
            "For teams that work across spreadsheets and email today and enter the same data more than once.",
          points: [
            "Orders, inventory, shifts and clients gathered in one place.",
            "The software connects to the tools you already use, such as POS, invoicing and email.",
            "Roles, permissions, an activity log and backups are included.",
          ],
        },
        {
          title: "Websites & digital presence",
          subtitle:
            "For companies that want a website able to turn visits into real inquiries.",
          points: [
            "Fast, well-crafted sites that you can update without difficulty.",
            "Technical SEO and a page structure built around what your customers search for.",
            "Contact forms, analytics and tracking set up before launch.",
          ],
        },
        {
          title: "Blockchain / Web3",
          subtitle:
            "For processes where you need to prove that data and documents have not been changed.",
          points: [
            "Notarization of documents and events.",
            "Supply-chain and process traceability.",
            "Smart contracts and wallets integrated into the systems you already have.",
          ],
        },
      ],
    },
    process: {
      steps: [
        {
          number: "01",
          title: "Analysis",
          desc: "We talk to the people who will use the software, look at how they work today and write down what is needed and where it makes sense to start.",
          deliverable: "Project document and quote",
        },
        {
          number: "02",
          title: "First version",
          desc: "We build the main features and put them in your team's hands early, so feedback comes from the people who use the software every day.",
          deliverable: "Working software to try out",
        },
        {
          number: "03",
          title: "Go-live",
          desc: "We set up access and backups, publish the software and show your team how to use it.",
          deliverable: "Documentation and training",
        },
        {
          number: "04",
          title: "Support",
          desc: "We stay available for fixes and new features, which we decide together based on how the software is used.",
          deliverable: "Maintenance and updates",
        },
      ],
    },
    contact: {
      title: "Tell us about your project.",
      subtitle:
        "In a free 20-minute call you tell us what you need, and we tell you honestly whether and how we can help.",
      responseTime: "We reply within 1-2 business days.",
      formLabels: {
        name: "Name",
        activity: "Company or industry",
        contact: "Email or phone",
        objective: "What do you need?",
      },
      formPlaceholders: {
        name: "John Smith",
        activity: "For example engineering firm, restaurant, e-commerce",
        contact: "name@company.com",
        objective:
          "For example: we track orders and stock in spreadsheets and would like software connected to our website",
      },
      evaluate: "Book a free call",
    },
    footer: {
      description:
        "Arras Industries is a software engineering studio that designs and builds management software, websites and blockchain integrations for companies.",
      copyright: "© {year} Arras Industries",
      sections: "Sections",
      contacts: "Contacts",
      email: SITE.email,
      phone: SITE.phoneDisplay,
      location: "Italy, working remotely",
    },
    support: {
      title: "How to support our research",
      subtitle:
        "We spend part of our time on prototypes and open-source projects, and if our work is useful to you, you can contribute with a donation.",
      amount: "Amount",
      network: "Network",
      sendMetaMask: "Send with wallet",
      sendPayPal: "Donate with PayPal",
      selectedNetwork: "Selected network",
      paypalCurrency: "With PayPal the amount is sent in euros.",
      transparency: "Transparency",
      transparencyDesc:
        "Crypto donations are public and can be verified on the blockchain, while PayPal donations stay private.",
      destinationWallet: "On-chain addresses",
      errors: {
        noMetaMask:
          "We could not find a wallet in your browser. If you use MetaMask, install the extension and try again.",
        invalidAmount: "Enter a valid amount.",
        txSent: "Transaction sent. Thank you for your support.",
        txFailed: "The transaction was canceled or did not go through.",
        networkAdd: "The selected network could not be added.",
        networkSwitch: "The network switch was canceled.",
        paypalConfig: "PayPal donations are not available at the moment.",
        paypalRedirect:
          "PayPal opened in a new tab, where you can complete the payment.",
        paypalBlocked:
          "Your browser blocked the PayPal window. Allow pop-ups for this site and try again.",
      },
    },
  },
};
