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
      training: "Formazione",
      support: "Sostieni la ricerca",
      letsTalk: "Parliamone",
    },
    services: {
      // The four offers shown under the home headline; links are set in HomePage.
      services: [
        {
          label: "Gestionali",
          title: "Sostituite fogli Excel ed email con un gestionale su misura.",
          line: "Una prima versione utilizzabile è pronta in 2-6 settimane, a seconda della complessità.",
        },
        {
          label: "Siti web",
          title: "Un sito che vi porta contatti e richieste di preventivo.",
          line: "Di solito è online in 3-5 settimane, con SEO tecnica, moduli di contatto e analytics già configurati.",
        },
        {
          label: "Blockchain",
          title: "Dimostrate che dati e documenti non sono stati modificati.",
          line: "Registriamo documenti e passaggi di filiera sulla blockchain. Se non vi serve, ve lo diciamo.",
        },
        {
          label: "Formazione",
          title: "Formate il vostro team su blockchain e intelligenza artificiale.",
          line: "I corsi li teniamo noi: la blockchain in parole semplici, l'AI da zero a un livello avanzato.",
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
          desc: "Sviluppiamo prima le funzioni principali e le diamo al vostro team, che inizia a usarle e ci segnala cosa cambiare.",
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
          desc: "Dopo il rilascio correggiamo gli errori e sviluppiamo le nuove funzioni che ci chiedete.",
          deliverable: "Manutenzione e aggiornamenti",
        },
      ],
    },
    contact: {
      title: "Raccontateci il vostro progetto.",
      subtitle:
        "In una call gratuita di 20 minuti ci spiegate di cosa avete bisogno, e vi diciamo se e come possiamo aiutarvi.",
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
      evaluate: "Continuate su WhatsApp",
      objectiveRequired: "Scriveteci in due righe di cosa avete bisogno.",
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
      title: "Come donare",
      subtitle:
        "Se questo lavoro vi è utile, potete sostenerlo con una donazione in criptovaluta o con PayPal.",
      amount: "Importo",
      network: "Rete",
      sendMetaMask: "Inviate con il wallet",
      sendPayPal: "Donate con PayPal",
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
        networkMismatch:
          "Il wallet è su una rete diversa da quella selezionata. Cambiate rete nel wallet e riprovate.",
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
      management: "Management software",
      websites: "Websites",
      about: "About us",
      portfolio: "Portfolio",
      innovation: "Web3",
      training: "Training",
      support: "Support research",
      letsTalk: "Let's talk",
    },
    services: {
      services: [
        {
          label: "Management software",
          title: "Replace spreadsheets and email with custom software.",
          line: "A first usable version is ready in 2-6 weeks, depending on complexity.",
        },
        {
          label: "Websites",
          title: "A website that brings you enquiries and quote requests.",
          line: "Usually live in 3-5 weeks, with technical SEO, contact forms and analytics already set up.",
        },
        {
          label: "Blockchain",
          title: "Prove that your data and documents have not been altered.",
          line: "We record documents and supply-chain steps on a blockchain. If you do not need one, we will say so.",
        },
        {
          label: "Training",
          title: "Train your team in blockchain and AI.",
          line: "We teach the courses ourselves: blockchain in plain words, AI from beginner to advanced.",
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
          desc: "We build the main features first and hand them to your team, so they can start using them and tell us what to change.",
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
          desc: "After release we fix bugs and build the new features you ask for.",
          deliverable: "Maintenance and updates",
        },
      ],
    },
    contact: {
      title: "Tell us about your project.",
      subtitle:
        "In a free 20-minute call you tell us what you need, and we tell you whether and how we can help.",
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
      evaluate: "Continue on WhatsApp",
      objectiveRequired: "Tell us in a couple of lines what you need.",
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
      title: "How to donate",
      subtitle:
        "If this work is useful to you, you can support it with a donation in cryptocurrency or through PayPal.",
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
        networkMismatch:
          "Your wallet is on a different network from the one selected. Switch network in your wallet and try again.",
        paypalConfig: "PayPal donations are not available at the moment.",
        paypalRedirect:
          "PayPal opened in a new tab, where you can complete the payment.",
        paypalBlocked:
          "Your browser blocked the PayPal window. Allow pop-ups for this site and try again.",
      },
    },
  },
};
