/** Copy of the /web3 page, one typed object per language. */
import type { ServicePage } from "./servicePage";

/** Research projects shown as proof, named as in src/lib/projects.ts. */
const PROOF_WORK = ["Knaut", "PQ Liquid Wallet", "DAO Portal"];

/**
 * Papers listed under the projects, by DOI as in src/lib/publications.ts:
 * the Knaut paper, the decision framework on when a blockchain is needed,
 * and the measurement of the cost of integrity verification.
 */
const PROOF_PAPER_DOIS = [
  "10.1109/COMPSAC69091.2026.00411",
  "10.1145/3794786.3830760",
  "10.1109/COMPSAC69091.2026.00394",
];

export const web3Page: ServicePage = {
  path: "/web3",
  it: {
    seo: {
      title: "Blockchain e Web3 per le aziende | Arras Industries",
      description:
        "Integriamo la blockchain nei processi aziendali in cui serve una prova verificabile: tracciabilità di filiera, notarizzazione di documenti e smart contract.",
      serviceName: "Integrazioni blockchain e Web3",
      serviceDescription:
        "Integrazione della blockchain nei processi aziendali: tracciabilità di filiera, notarizzazione di documenti e smart contract.",
      serviceType: "Integrazioni blockchain e Web3",
    },
    hero: {
      breadcrumb: "Blockchain e Web3",
      title: "Blockchain per i\u00a0processi in cui serve una prova verificabile.",
      subtitle:
        "Ci occupiamo di notarizzazione, tracciabilità e smart contract, collegati ai sistemi che avete già.",
    },
    facts: [
      "Prototipo su rete di test prima della messa in produzione",
      "Tech lead con dottorato in blockchain e DLT",
      "Se la blockchain non serve, ve lo diciamo",
    ],
    sections: {
      fit: {
        heading: "Quando la blockchain ha senso",
        body: "La blockchain è utile quando più parti devono basarsi sugli stessi dati senza doversi fidare l'una dell'altra, oppure quando bisogna dimostrare che un documento non è stato modificato.\n\nI casi che incontriamo più spesso sono la tracciabilità di filiera, la notarizzazione di documenti con data e ora verificabili, i registri di audit per la conformità e le regole eseguite in automatico da uno smart contract.\n\nSe il vostro caso non ha queste esigenze ve lo diciamo e vi proponiamo una soluzione tradizionale, più semplice ed economica.",
      },
      scope: {
        heading: "Cosa facciamo",
        body: "Lavoriamo su notarizzazione, tracciabilità di eventi, identità digitale e controllo degli accessi. Integriamo anche wallet e pagamenti in criptovaluta.\n\nPer ogni progetto definiamo cosa va registrato sulla blockchain e cosa resta nei vostri sistemi, quale rete usare, quanto costerà ogni transazione e come il tutto si collega ai sistemi che avete già.\n\nFormiamo anche il vostro team, in modo che sappia leggere e verificare le prove registrate e gestire i casi particolari. Alla consegna trovate documentazione tecnica, monitoraggio e un piano di manutenzione.",
      },
      measure: {
        heading: "Come valutiamo un progetto",
        body: "Prima di sviluppare verifichiamo se esiste un obbligo legale o di audit, quanti soggetti sono coinvolti, quante registrazioni servono ogni giorno, quale costo per transazione è accettabile e quali dati devono restare privati.",
      },
    },
    proof: {
      heading: "Progetti e ricerca su blockchain",
      work: PROOF_WORK,
      paperDois: PROOF_PAPER_DOIS,
    },
    process: {
      title: "Come lavoriamo",
      steps: [
        {
          title: "Valutazione",
          desc: "Verifichiamo requisiti, soggetti coinvolti e costi per transazione.",
          deliverable: "Analisi di fattibilità",
        },
        {
          title: "Prototipo",
          desc: "Realizziamo una prima versione su una rete di test, così il flusso si può provare senza costi reali.",
          deliverable: "Prototipo funzionante su rete di test",
        },
        {
          title: "Integrazione",
          desc: "Colleghiamo la soluzione ai vostri sistemi, la pubblichiamo sulla rete principale e formiamo il team.",
          deliverable: "Sistema in produzione e documentazione",
        },
        {
          title: "Monitoraggio",
          desc: "Controlliamo transazioni, costi e funzionamento. Se qualcosa non va, interveniamo.",
          deliverable: "Monitoraggio e assistenza",
        },
      ],
    },
    useCases: {
      title: "Casi d'uso",
      items: [
        {
          title: "Tracciabilità agroalimentare",
          description:
            "Ogni passaggio della filiera viene registrato e può essere verificato anche dal consumatore finale.",
        },
        {
          title: "Notarizzazione di contratti",
          description:
            "Registrazione con data e ora verificabili di contratti, accordi e documenti, utile come prova che il contenuto non è stato modificato.",
        },
        {
          title: "Filiera manifatturiera",
          description:
            "Tracciamento dei componenti, delle certificazioni di origine e della conformità lungo tutta la catena di fornitura.",
        },
        {
          title: "Audit e conformità",
          description:
            "Registro delle operazioni in cui ogni modifica è rilevabile, per audit e verifiche esterne.",
        },
        {
          title: "Identità digitale",
          description:
            "Sistemi di accesso verificabili, in cui ogni azione può essere attribuita a chi l'ha compiuta.",
        },
        {
          title: "Pagamenti internazionali",
          description:
            "Pagamenti in criptovaluta da clienti esteri, con ricevuta registrata sulla blockchain.",
        },
      ],
    },
    faq: {
      title: "Domande frequenti su blockchain e Web3",
      subtitle:
        "Le domande che ci fanno più spesso su requisiti, costi e limiti della blockchain.",
      items: [
        {
          title: "La nostra azienda ha bisogno della blockchain?",
          content:
            "Spesso non serve. La blockchain ha senso quando servono tracciabilità, notarizzazione o dati che terzi devono poter verificare. Se il problema si risolve con un database tradizionale, ve lo diciamo subito.",
        },
        {
          title: "Quanto costa integrare la blockchain?",
          content:
            "Dipende dal caso d'uso. Un prototipo dimostrativo (proof of concept) richiede di solito qualche settimana di lavoro. Dopo una call gratuita di valutazione vi mandiamo un preventivo dettagliato.",
        },
        {
          title: "Quale blockchain usate?",
          content:
            "Dipende dal caso: Ethereum quando conta la massima sicurezza, Polygon o Arbitrum per contenere i costi, una rete privata quando i dati sono sensibili. Vi spieghiamo sempre il motivo della scelta.",
        },
        {
          title: "I nostri clienti devono avere un wallet di criptovalute?",
          content:
            "Non necessariamente. Possiamo nascondere la parte blockchain dietro un'interfaccia tradizionale: i vostri clienti usano il sistema senza gestire un wallet.",
        },
        {
          title: "È sicuro?",
          content:
            "La sicurezza dipende soprattutto da come è scritto il codice degli smart contract e da come sono custodite le chiavi. Di entrambi teniamo conto fin dalla progettazione. Per i contratti più delicati si può prevedere un audit esterno.",
        },
      ],
    },
    cta: {
      title: "Valutiamo insieme il vostro caso.",
      subtitle: "In 20 minuti capiamo se la blockchain risolve il vostro problema.",
    },
  },
  en: {
    seo: {
      title: "Blockchain and Web3 for business | Arras Industries",
      description:
        "We integrate blockchain into business processes that need verifiable proof: supply-chain traceability, document notarization and smart contracts.",
      serviceName: "Blockchain and Web3 integration",
      serviceDescription:
        "Blockchain and Web3 integration for businesses: supply-chain traceability, document notarization and smart contracts.",
      serviceType: "Blockchain and Web3 integrations",
    },
    hero: {
      breadcrumb: "Blockchain and Web3",
      title: "Blockchain for processes that need verifiable proof.",
      subtitle:
        "We work on notarization, traceability and smart contracts, connected to the systems you already have.",
    },
    facts: [
      "Prototype on a test network before going into production",
      "Tech lead with a PhD in blockchain and DLT",
      "If you do not need blockchain, we say so",
    ],
    sections: {
      fit: {
        heading: "When blockchain makes sense",
        body: "Blockchain is useful when several parties need to rely on the same data without having to trust each other, or when you need to prove that a document has not been altered.\n\nThe cases we see most often are supply-chain traceability, document notarization with a verifiable timestamp, audit trails for compliance and rules executed automatically by a smart contract.\n\nIf your case has none of these requirements we propose a conventional solution, which is simpler and cheaper.",
      },
      scope: {
        heading: "What we do",
        body: "Our projects cover notarization, event traceability, digital identity and access control. We also integrate wallets and crypto payments.\n\nFor each project we define what is recorded on the blockchain and what stays in your own systems, which network to use, what each transaction will cost and how it all connects to the systems you already have.\n\nWe also train your team to read and verify the on-chain records and to handle edge cases. At handover you get technical documentation, monitoring and a maintenance plan.",
      },
      measure: {
        heading: "How we assess a project",
        body: "Before building we check whether there is a legal or audit requirement, how many parties are involved, how many records are needed each day, what cost per transaction is acceptable and which data must stay private.",
      },
    },
    proof: {
      heading: "Blockchain projects and research",
      work: PROOF_WORK,
      paperDois: PROOF_PAPER_DOIS,
    },
    process: {
      title: "How we work",
      steps: [
        {
          title: "Assessment",
          desc: "We check requirements, parties involved and cost per transaction.",
          deliverable: "Feasibility analysis",
        },
        {
          title: "Prototype",
          desc: "We build a first version on a test network, so the flow can be tried without real costs.",
          deliverable: "Working prototype on a test network",
        },
        {
          title: "Integration",
          desc: "We connect the solution to your systems, deploy it on the main network and train your team.",
          deliverable: "Production system and documentation",
        },
        {
          title: "Monitoring",
          desc: "We monitor transactions, costs and system behaviour. If something goes wrong, we step in.",
          deliverable: "Monitoring and support",
        },
      ],
    },
    useCases: {
      title: "Use cases",
      items: [
        {
          title: "Food and agriculture traceability",
          description:
            "Every step in the supply chain is recorded and can be verified by the end consumer too.",
        },
        {
          title: "Contract notarization",
          description:
            "Timestamped records of contracts, agreements and documents, useful as proof that the content has not been changed.",
        },
        {
          title: "Manufacturing supply chain",
          description:
            "Tracking of components, certificates of origin and compliance along the whole supply chain.",
        },
        {
          title: "Audit and compliance",
          description:
            "A log of operations in which any change can be detected, for audits and external checks.",
        },
        {
          title: "Digital identity",
          description:
            "Verifiable access systems, in which every action can be traced to the person who performed it.",
        },
        {
          title: "International payments",
          description:
            "Crypto wallet payments for international customers, with an on-chain receipt.",
        },
      ],
    },
    faq: {
      title: "Questions about blockchain and Web3",
      subtitle:
        "The questions we are asked most often about the requirements, costs and limits of blockchain.",
      items: [
        {
          title: "Does our business need blockchain?",
          content:
            "Often it does not. Blockchain makes sense when you need traceability, notarization or verification by third parties. If a traditional database solves the problem, we tell you straight away.",
        },
        {
          title: "How much does blockchain integration cost?",
          content:
            "It depends on the use case. A proof of concept usually takes a few weeks of work. After a free assessment call we send you a detailed quote.",
        },
        {
          title: "Which blockchain do you use?",
          content:
            "We choose the network to suit the case: Ethereum when security matters most, Polygon or Arbitrum to keep costs down, private networks for sensitive data. We always explain why.",
        },
        {
          title: "Do our customers need a crypto wallet?",
          content:
            "Not necessarily. We can hide the blockchain layer behind a conventional interface, so your customers use the system without having to manage a wallet.",
        },
        {
          title: "Is it secure?",
          content:
            "Security depends mostly on how the smart contract code is written and how the keys are stored. We deal with both from the design stage. For the most sensitive contracts you can add an external audit.",
        },
      ],
    },
    cta: {
      title: "Let's look at your use case.",
      subtitle: "In 20 minutes we work out whether blockchain solves your problem.",
    },
  },
};
