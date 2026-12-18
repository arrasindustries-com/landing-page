import { Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ServicePageLayout, {
  type ServicePageContent,
} from "./ServicePageLayout";

export default function Web3Page() {
  const { language } = useLanguage();
  const isIt = language === "it";
  const blockchainFrames = [
    "/assets/blockchain/Blockchain_1.webp",
    "/assets/blockchain/Blockchain_2.webp",
    "/assets/blockchain/Blockchain_3.webp",
    "/assets/blockchain/Blockchain_4.webp",
    "/assets/blockchain/Blockchain_5.webp",
    "/assets/blockchain/Blockchain_6.webp",
    "/assets/blockchain/Blockchain_7.webp",
    "/assets/blockchain/Blockchain_8.webp",
  ];

  const content: ServicePageContent = {
    seo: {
      titleIt:
        "Soluzioni Blockchain e Web3 per Aziende | Arras Industries",
      titleEn:
        "Blockchain & Web3 Solutions for Business | Arras Industries",
      descriptionIt:
        "Integriamo la blockchain nei processi aziendali in cui serve una prova verificabile, come la tracciabilità di filiera, la notarizzazione di documenti, l'identità digitale e le regole eseguite da smart contract.",
      descriptionEn:
        "We integrate blockchain into business processes that need verifiable proof, such as supply-chain traceability, document notarization, digital identity and rules executed by smart contracts.",
      keywordsIt: [
        "soluzioni blockchain per aziende",
        "integrazioni web3 per imprese",
        "tracciabilità blockchain",
        "notarizzazione documentale blockchain",
        "identità digitale decentralizzata",
        "smart contract per processi aziendali",
        "integrazione wallet aziendale",
      ],
      keywordsEn: [
        "blockchain solutions for businesses",
        "web3 integration services",
        "blockchain traceability systems",
        "document notarization on blockchain",
        "digital identity solutions",
        "smart contract development for business",
        "wallet integration for platforms",
      ],
      path: "/web3",
      ogImagePath: "/images/og/web3.jpg",
      jsonLd: [
        {
          "@type": "Service",
          "@id": "https://arrasindustries.com/web3#service",
          name: isIt
            ? "Soluzioni Blockchain e Web3"
            : "Blockchain & Web3 Solutions",
          description: isIt
            ? "Integrazione blockchain e web3 per aziende: tracciabilità, notarizzazione e automazioni verificabili."
            : "Blockchain and web3 integration for businesses: traceability, notarization, and verifiable automations.",
          provider: {
            "@type": "Organization",
            "@id": "https://arrasindustries.com/#organization",
          },
          serviceType: isIt
            ? "Integrazioni blockchain e web3"
            : "Blockchain and web3 integrations",
          areaServed: "IT",
          url: "https://arrasindustries.com/web3",
        },
      ],
    },
    hero: {
      icon: <Sparkles className="h-4 w-4" />,
      breadcrumb: isIt ? "Blockchain & Web3" : "Blockchain & Web3",
      title: isIt
        ? "Blockchain per i processi in cui serve una prova verificabile."
        : "Blockchain for processes that need verifiable proof.",
      subtitle: isIt
        ? "Ci occupiamo di notarizzazione, tracciabilità e smart contract, e poiché il nostro tech lead ha un dottorato su blockchain e DLT vi diciamo con chiarezza anche quando la blockchain non conviene."
        : "We work on notarization, traceability and smart contracts, and since our tech lead holds a PhD in blockchain and DLT we will also tell you clearly when blockchain is not worth it.",
      image: blockchainFrames[0],
      animationFrames: blockchainFrames,
    },
    sections: isIt
      ? [
          {
            heading: "Quando la blockchain ha senso",
            body: "La blockchain è utile quando più parti devono basarsi sugli stessi dati senza doversi fidare l'una dell'altra, oppure quando bisogna dimostrare che un documento non è stato modificato.\n\nI casi che incontriamo più spesso sono la tracciabilità di filiera, la notarizzazione di documenti con data certa, i registri di audit per la conformità e le regole eseguite in automatico da uno smart contract.\n\nSe il vostro caso non ha queste esigenze ve lo diciamo, e vi proponiamo una soluzione tradizionale, più semplice ed economica.",
          },
          {
            heading: "Cosa facciamo",
            body: "Lavoriamo su notarizzazione, tracciabilità di eventi, identità digitale e controllo degli accessi, e integriamo wallet e pagamenti in criptovaluta quando c'è un motivo concreto per farlo.\n\nPer ogni progetto definiamo cosa va registrato on-chain e cosa resta fuori, quale rete usare, quanto costerà ogni transazione e come il sistema si collega a quelli che avete già.\n\nFormiamo anche il vostro team, in modo che sappia leggere e verificare le prove registrate e gestire i casi particolari.",
          },
          {
            heading: "Come valutiamo un progetto",
            body: "Prima di sviluppare verifichiamo se esiste un obbligo legale o di audit, quanti soggetti sono coinvolti, quante registrazioni servono ogni giorno, quale costo per transazione è accettabile e quali dati devono restare privati.\n\nAlla consegna trovate documentazione tecnica, monitoraggio e un piano di manutenzione, così il sistema resta gestibile anche dopo il rilascio.",
          },
        ]
      : [
          {
            heading: "When blockchain makes sense",
            body: "Blockchain is useful when several parties need to rely on the same data without having to trust each other, or when you need to prove that a document has not been altered.\n\nThe cases we meet most often are supply-chain traceability, document notarization with a reliable timestamp, audit trails for compliance and rules executed automatically by a smart contract.\n\nIf your case has none of these needs we will tell you, and propose a traditional solution that is simpler and cheaper.",
          },
          {
            heading: "What we do",
            body: "We work on notarization, event traceability, digital identity and access control, and we integrate wallets and crypto payments when there is a concrete reason to do so.\n\nFor each project we define what goes on-chain and what stays off it, which network to use, what each transaction will cost and how the system connects to the ones you already have.\n\nWe also train your team, so that they can read and verify the recorded proofs and handle edge cases.",
          },
          {
            heading: "How we assess a project",
            body: "Before building we check whether there is a legal or audit requirement, how many parties are involved, how many records are written each day, what cost per transaction is acceptable and which data must stay private.\n\nAt handover you get technical documentation, monitoring and a maintenance plan, so the system stays manageable after release.",
          },
        ],
    useCases: {
      title: isIt ? "Casi d'uso" : "Use cases",
      items: isIt
        ? [
            {
              title: "Tracciabilità agroalimentare",
              description:
                "Ogni passaggio della filiera viene registrato e può essere verificato anche dal consumatore finale.",
            },
            {
              title: "Notarizzazione contratti",
              description:
                "Registrazione con data certa di contratti, accordi e documenti, utile come prova che il contenuto non è stato modificato.",
            },
            {
              title: "Supply chain manifatturiera",
              description:
                "Tracciamento dei componenti, delle certificazioni di origine e della conformità lungo tutta la catena di fornitura.",
            },
            {
              title: "Audit e conformità",
              description:
                "Registro non modificabile delle operazioni per audit, conformità e verifiche esterne.",
            },
            {
              title: "Identità digitale",
              description:
                "Sistemi di accesso verificabili, in cui ogni azione può essere attribuita a chi l'ha compiuta.",
            },
            {
              title: "Pagamenti internazionali",
              description:
                "Pagamenti con wallet crypto per clienti esteri, con ricevuta registrata on-chain.",
            },
          ]
        : [
            {
              title: "Food & agriculture traceability",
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
              title: "Audit & compliance",
              description:
                "A tamper-proof log of operations for audits, compliance and external checks.",
            },
            {
              title: "Digital identity",
              description:
                "Verifiable access systems, in which every action can be traced to the person who performed it.",
            },
            {
              title: "International payments",
              description:
                "Crypto wallet payments for international clients, with an on-chain receipt.",
            },
          ],
    },
    process: {
      title: isIt ? "Come lavoriamo" : "How we work",
      steps: isIt
        ? [
            {
              number: "01",
              title: "Valutazione",
              desc: "Verifichiamo se la blockchain serve davvero al vostro caso, e se non serve ve lo diciamo e proponiamo un'alternativa.",
              deliverable: "Analisi di fattibilità",
            },
            {
              number: "02",
              title: "Prototipo",
              desc: "Realizziamo una prima versione su una rete di test, così il flusso si può provare senza costi reali.",
              deliverable: "Prototipo funzionante su testnet",
            },
            {
              number: "03",
              title: "Integrazione",
              desc: "Colleghiamo la soluzione ai vostri sistemi, la pubblichiamo sulla rete principale e formiamo il team.",
              deliverable: "Sistema in produzione e documentazione",
            },
            {
              number: "04",
              title: "Monitoraggio",
              desc: "Teniamo d'occhio transazioni, costi e funzionamento, e interveniamo quando serve.",
              deliverable: "Monitoraggio e assistenza",
            },
          ]
        : [
            {
              number: "01",
              title: "Assessment",
              desc: "We check whether blockchain fits your case, and if it does not we tell you and propose an alternative.",
              deliverable: "Feasibility analysis",
            },
            {
              number: "02",
              title: "Prototype",
              desc: "We build a first version on a test network, so the flow can be tried without real costs.",
              deliverable: "Working prototype on testnet",
            },
            {
              number: "03",
              title: "Integration",
              desc: "We connect the solution to your systems, deploy it on mainnet and train your team.",
              deliverable: "Production system and documentation",
            },
            {
              number: "04",
              title: "Monitoring",
              desc: "We keep an eye on transactions, costs and system behavior, and step in when needed.",
              deliverable: "Monitoring and support",
            },
          ],
    },
    faq: {
      title: isIt
        ? "Domande frequenti su blockchain e web3"
        : "Blockchain & Web3 FAQ",
      subtitle: isIt
        ? "Le domande che ci fanno più spesso su requisiti, costi e limiti della blockchain."
        : "The questions we are asked most often about the requirements, costs and limits of blockchain.",
      items: isIt
        ? [
            {
              title: "La mia azienda ha bisogno della blockchain?",
              content:
                "Spesso non serve: la blockchain ha senso quando servono tracciabilità, notarizzazione o verificabilità da parte di terzi, e se il problema si risolve con un database tradizionale ve lo diciamo subito.",
            },
            {
              title: "Quanto costa integrare la blockchain?",
              content:
                "Dipende dal caso d'uso: un proof of concept richiede di solito qualche settimana di lavoro, e dopo una call gratuita di valutazione vi mandiamo un preventivo dettagliato.",
            },
            {
              title: "Quale blockchain usate?",
              content:
                "Scegliamo la rete in base al caso: Ethereum quando conta la massima sicurezza, Polygon o Arbitrum per contenere i costi, reti private quando i dati sono sensibili, e vi spieghiamo sempre il motivo della scelta.",
            },
            {
              title: "I miei clienti devono avere un wallet crypto?",
              content:
                "Non necessariamente, perché possiamo nascondere la parte blockchain dietro un'interfaccia tradizionale e i vostri clienti usano il sistema senza dover gestire un wallet.",
            },
            {
              title: "È sicuro?",
              content:
                "La sicurezza dipende soprattutto da come viene scritto il codice degli smart contract e da come vengono custodite le chiavi, per questo seguiamo pratiche di sviluppo sicuro e sottoponiamo il codice a revisione prima del rilascio.",
            },
          ]
        : [
            {
              title: "Does my business need blockchain?",
              content:
                "Often it does not: blockchain makes sense when you need traceability, notarization or third-party verifiability, and if a traditional database solves the problem we tell you straight away.",
            },
            {
              title: "How much does blockchain integration cost?",
              content:
                "It depends on the use case: a proof of concept usually takes a few weeks of work, and after a free assessment call we send you a detailed quote.",
            },
            {
              title: "Which blockchain do you use?",
              content:
                "We choose the network for the case: Ethereum when security matters most, Polygon or Arbitrum to keep costs down, private networks for sensitive data, and we always explain why.",
            },
            {
              title: "Do my clients need a crypto wallet?",
              content:
                "Not necessarily, because we can hide the blockchain layer behind a conventional interface, so your clients use the system without having to manage a wallet.",
            },
            {
              title: "Is it secure?",
              content:
                "Security depends mostly on how the smart contract code is written and how keys are stored, so we follow secure development practices and review the code before release.",
            },
          ],
    },
    cta: {
      title: isIt
        ? "Valutiamo insieme il vostro caso."
        : "Let's look at your use case.",
      subtitle: isIt
        ? "In 20 minuti capiamo se la blockchain risolve il vostro problema o se esiste una strada più semplice."
        : "In 20 minutes we work out whether blockchain solves your problem or whether there is a simpler route.",
      buttonText: isIt ? "Prenota una call gratuita" : "Book a free call",
    },
  };

  return <ServicePageLayout content={content} />;
}
