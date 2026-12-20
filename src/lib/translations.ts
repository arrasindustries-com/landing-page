export type Language = "it" | "en";

/** BCP 47 tag of each site language, as used in schema.org inLanguage. */
export const LANGUAGE_TAG: Record<Language, string> = { it: "it-IT", en: "en-GB" };

/**
 * Shared IT/EN copy read through `useLanguage().t`: header, footer, contact
 * form, labels used by more than one page and the donation section.
 * Page-specific copy lives in src/content/ or in the page components.
 */
export const translations = {
  it: {
    nav: {
      management: "Gestionali",
      websites: "Siti web",
      blockchain: "Blockchain",
      portfolio: "Portfolio",
      about: "Chi siamo",
      contact: "Contatti",
      support: "Sostenete la ricerca",
      shortCall: "Call gratuita",
    },
    header: {
      home: "Arras Industries, pagina iniziale",
      mainNav: "Principale",
      menu: "Menu",
      openMenu: "Aprite il menu",
      closeMenu: "Chiudete il menu",
      // Name the action: shown beside the button and read as its name.
      switchToLightTheme: "Passate al tema chiaro",
      switchToDarkTheme: "Passate al tema scuro",
      // Shown in the other language, with a matching lang attribute.
      otherLanguage: "English version",
      callUs: "Chiamateci",
      whatsapp: "Scriveteci su WhatsApp",
    },
    common: {
      skipToContent: "Andate al contenuto",
      newTab: "si apre in una nuova scheda",
      loadError: "Non siamo riusciti a caricare questa pagina.",
      reload: "Ricaricate la pagina",
      phone: "Telefono",
    },
    cta: {
      requestCall: "Richiedete una call gratuita",
    },
    projectKinds: {
      website: "Sito realizzato",
      research: "Progetto open source",
    },
    contact: {
      title: "Raccontateci il vostro progetto.",
      subtitle:
        "In una call gratuita di 20 minuti ci spiegate di cosa avete bisogno e vi diciamo se e come possiamo aiutarvi.",
      channels: "Contatti diretti",
      whatsappRow: "Scriveteci in chat",
      formLabels: {
        name: "Nome",
        activity: "Azienda o settore",
        contact: "Email o telefono",
        objective: "Di cosa avete bisogno?",
      },
      formPlaceholders: {
        name: "Mario Rossi",
        activity: "Studio tecnico, ristorante",
        contact: "nome@azienda.it",
        objective:
          "Per esempio: oggi gestiamo ordini e magazzino su Excel e vorremmo un gestionale collegato al sito",
      },
      required: "obbligatorio",
      errors: {
        contact: "Indicate un indirizzo email o un numero di telefono.",
        objective: "Scrivete in due righe di cosa avete bisogno.",
      },
      sendWhatsApp: "Inviate su WhatsApp",
      sendEmail: "Inviate per email",
      helper:
        "Il messaggio si apre già compilato in WhatsApp o nel vostro programma di posta: lo rileggete e lo inviate voi. Dal sito non parte nessun dato.",
      nextTitle: "Cosa succede dopo",
      nextSteps: [
        {
          title: "Ci scrivete",
          desc: "Con il modulo, per email, per telefono o su WhatsApp.",
        },
        {
          title: "Call gratuita di 20 minuti",
          desc: "Parliamo con voi di come lavorate oggi e di cosa vi serve.",
        },
        {
          title: "Preventivo scritto",
          desc: "Mettiamo per iscritto cosa serve e da dove conviene partire.",
        },
      ],
    },
    footer: {
      description:
        "Arras Industries è uno studio di ingegneria software che progetta e sviluppa gestionali, siti web e integrazioni blockchain per piccole e medie imprese.",
      pages: "Pagine",
      contact: "Contatti",
      location: "Italia, lavoriamo da remoto",
      cta: {
        title: "Parliamo del vostro progetto.",
        subtitle: "In 20 minuti capiamo di cosa avete bisogno e se possiamo aiutarvi.",
        email: "Scriveteci un'email",
      },
      titleBlock: {
        label: "Dati di questa versione del sito",
        document: "Documento",
        revision: "Revisione",
        date: "Data",
        type: "Caratteri",
      },
      legal: {
        vat: "P.IVA",
        office: "Sede legale",
      },
    },
    support: {
      title: "Come donare",
      subtitle:
        "Se questo lavoro vi è utile, potete sostenerlo con una donazione in criptovaluta o con PayPal.",
      methods: "Metodo di donazione",
      paypalNote: "In euro",
      walletNote: "In criptovaluta",
      amount: "Importo",
      network: "Rete",
      recipient: "Indirizzo di destinazione",
      sendWallet: "Inviate con il wallet",
      sending: "Invio in corso",
      sendPayPal: "Donate con PayPal",
      paypalNewTab: "PayPal si apre in una nuova scheda.",
      walletConfirm: "Importo e rete si confermano nel wallet prima dell'invio.",
      funds: "A cosa servono",
      fundsDesc:
        "Pagano i server delle demo pubbliche, le commissioni di rete per i test sulla blockchain e gli strumenti di sviluppo.",
      transparency: "Trasparenza",
      transparencyDesc:
        "Le donazioni in criptovaluta sono pubbliche e verificabili sulla blockchain, mentre quelle via PayPal restano private.",
      viewAddresses: "Elenco degli indirizzi",
      closeAddresses: "Chiudete l'elenco degli indirizzi",
      destinationWallet: "Indirizzi on-chain",
      errors: {
        noMetaMask:
          "Non abbiamo trovato un wallet nel browser. Se usate MetaMask, installate l'estensione e riprovate.",
        invalidAmount: "Inserite un importo valido.",
        txSent: "Transazione inviata. Grazie per il vostro sostegno.",
        txCancelled: "Avete annullato l'operazione nel wallet.",
        txFailed: "La transazione non è andata a buon fine.",
        walletBusy:
          "C'è già una richiesta aperta nel wallet. Apritelo, completatela o annullatela, poi riprovate.",
        networkAdd: "Non è stato possibile aggiungere la rete selezionata.",
        networkSwitch: "Il cambio di rete è stato annullato.",
        wrongNetwork:
          "Il wallet non è passato alla rete selezionata. Non è stata richiesta nessuna transazione.",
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
      management: "Business software",
      websites: "Websites",
      blockchain: "Blockchain",
      portfolio: "Portfolio",
      about: "About us",
      contact: "Contact",
      support: "Support our research",
      shortCall: "Free call",
    },
    header: {
      home: "Arras Industries, home page",
      mainNav: "Main",
      menu: "Menu",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      switchToLightTheme: "Switch to light theme",
      switchToDarkTheme: "Switch to dark theme",
      otherLanguage: "Versione italiana",
      callUs: "Call us",
      whatsapp: "Message us on WhatsApp",
    },
    common: {
      skipToContent: "Skip to content",
      newTab: "opens in a new tab",
      loadError: "We could not load this page.",
      reload: "Reload the page",
      phone: "Phone",
    },
    cta: {
      requestCall: "Request a free call",
    },
    projectKinds: {
      website: "Website we built",
      research: "Open-source project",
    },
    contact: {
      title: "Tell us about your project.",
      subtitle:
        "In a free 20-minute call you tell us what you need, and we tell you whether and how we can help.",
      channels: "Direct contact",
      whatsappRow: "Send us a message",
      formLabels: {
        name: "Name",
        activity: "Company or sector",
        contact: "Email or phone",
        objective: "What do you need?",
      },
      formPlaceholders: {
        name: "John Smith",
        activity: "Design firm, restaurant",
        contact: "name@company.com",
        objective:
          "For example: we track orders and stock in spreadsheets and would like software connected to our website",
      },
      required: "required",
      errors: {
        contact: "Enter an email address or a phone number.",
        objective: "Tell us in a couple of lines what you need.",
      },
      sendWhatsApp: "Send on WhatsApp",
      sendEmail: "Send by email",
      helper:
        "The message opens already filled in, in WhatsApp or in your email app. You read it and send it yourself. No data leaves this site.",
      nextTitle: "What happens next",
      nextSteps: [
        {
          title: "You get in touch",
          desc: "Through the form, by email, by phone or on WhatsApp.",
        },
        {
          title: "A free 20-minute call",
          desc: "We talk with you about how you work today and what you need.",
        },
        {
          title: "A written quote",
          desc: "We put in writing what is needed and where to start.",
        },
      ],
    },
    footer: {
      description:
        "Arras Industries is a software engineering studio. We design and build custom business software, websites and blockchain integrations.",
      pages: "Pages",
      contact: "Contact",
      location: "Based in Italy, working remotely",
      cta: {
        title: "Let's talk about your project.",
        subtitle: "In 20 minutes we work out what you need and whether we can help.",
        email: "Send us an email",
      },
      titleBlock: {
        label: "Details of this version of the site",
        document: "Document",
        revision: "Revision",
        date: "Date",
        type: "Typefaces",
      },
      legal: {
        vat: "VAT no.",
        office: "Registered office",
      },
    },
    support: {
      title: "How to donate",
      subtitle:
        "If this work is useful to you, you can support it with a donation in cryptocurrency or through PayPal.",
      methods: "Donation method",
      paypalNote: "In euros",
      walletNote: "In cryptocurrency",
      amount: "Amount",
      network: "Network",
      recipient: "Destination address",
      sendWallet: "Send from your wallet",
      sending: "Sending",
      sendPayPal: "Donate with PayPal",
      paypalNewTab: "Opens PayPal in a new tab.",
      walletConfirm: "You confirm the amount and the network in your wallet before sending.",
      funds: "Where the money goes",
      fundsDesc:
        "They pay for the servers of the public demos, network fees for on-chain tests and development tools.",
      transparency: "Transparency",
      transparencyDesc:
        "Crypto donations are public and can be verified on the blockchain, while PayPal donations stay private.",
      viewAddresses: "Show the address list",
      closeAddresses: "Close the address list",
      destinationWallet: "On-chain addresses",
      errors: {
        noMetaMask:
          "We could not find a wallet in your browser. If you use MetaMask, install the extension and try again.",
        invalidAmount: "Enter a valid amount.",
        txSent: "Transaction sent. Thank you for your support.",
        txCancelled: "You cancelled the request in the wallet.",
        txFailed: "The transaction did not go through.",
        walletBusy:
          "There is already a request open in your wallet. Open it, complete or cancel it, then try again.",
        networkAdd: "The selected network could not be added.",
        networkSwitch: "The network switch was cancelled.",
        wrongNetwork:
          "The wallet did not switch to the selected network. No transaction was requested.",
        paypalConfig: "PayPal donations are not available at the moment.",
        paypalRedirect:
          "PayPal opened in a new tab, where you can complete the payment.",
        paypalBlocked:
          "Your browser blocked the PayPal window. Allow pop-ups for this site and try again.",
      },
    },
  },
};

/** Shape of one language's shared copy. */
export type Translations = (typeof translations)[Language];
