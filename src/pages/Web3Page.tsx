import { Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { SITE_ORIGIN } from "@/config/site";
import { BLOCKCHAIN_FRAMES } from "@/lib/frames";
import { projects } from "@/lib/projects";
import { featuredPublications, publications } from "@/lib/publications";
import ServicePageLayout, {
  type ServicePageContent,
} from "./ServicePageLayout";

/** Projects listed in the research block, in display order. */
const PROOF_PROJECTS = ["Knaut", "DAO Portal", "PQ Liquid Wallet"];

/** Anchor of the research block, target of the second hero button. */
const RESEARCH_ID = "ricerca";

export default function Web3Page() {
  const { language } = useLanguage();
  const isIt = language === "it";
  const content: ServicePageContent = {
    seo: {
      titleIt:
        "Soluzioni Blockchain e Web3 per Aziende | Arras Industries",
      titleEn:
        "Blockchain & Web3 Solutions for Business | Arras Industries",
      descriptionIt:
        "Integriamo la blockchain nei processi aziendali in cui serve una prova verificabile, come la tracciabilità di filiera, la notarizzazione di documenti, l'identità digitale e le regole eseguite da smart contract.",
      descriptionEn:
        "We integrate blockchain into business processes that need verifiable proof, such as supply-chain traceability, document notarisation, digital identity and rules executed by smart contracts.",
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
          "@id": `${SITE_ORIGIN}/web3#service`,
          name: isIt
            ? "Soluzioni Blockchain e Web3"
            : "Blockchain & Web3 Solutions",
          description: isIt
            ? "Integrazione blockchain e web3 per aziende: tracciabilità, notarizzazione e automazioni verificabili."
            : "Blockchain and web3 integration for businesses: traceability, notarisation, and verifiable automations.",
          provider: {
            "@type": "Organization",
            "@id": `${SITE_ORIGIN}/#organization`,
          },
          serviceType: isIt
            ? "Integrazioni blockchain e web3"
            : "Blockchain and web3 integrations",
          areaServed: "IT",
          url: `${SITE_ORIGIN}/web3`,
        },
      ],
    },
    hero: {
      icon: <Sparkles className="h-4 w-4" />,
      breadcrumb: isIt ? "Blockchain e Web3" : "Blockchain & Web3",
      title: isIt
        ? "Blockchain per i processi in cui serve una prova verificabile."
        : "Blockchain for processes that need verifiable proof.",
      subtitle: isIt
        ? "Ci occupiamo di notarizzazione, tracciabilità e smart contract, collegati ai sistemi che avete già. Il nostro tech lead ha un dottorato su blockchain e DLT."
        : "We work on notarisation, traceability and smart contracts, connected to the systems you already have. Our tech lead holds a PhD in blockchain and DLT.",
      image: BLOCKCHAIN_FRAMES[0],
      animationFrames: BLOCKCHAIN_FRAMES,
      secondaryAction: {
        label: isIt ? "Pubblicazioni e codice" : "Papers and code",
        to: `#${RESEARCH_ID}`,
      },
    },
    proof: {
      id: RESEARCH_ID,
      title: isIt ? "Ricerca e codice pubblico" : "Research and open-source code",
      intro: isIt
        ? "Lavoriamo su questi temi anche come ricercatori."
        : "We also work on these topics as researchers.",
      publications: featuredPublications("web3"),
      projects: PROOF_PROJECTS.flatMap((name) =>
        projects.filter((project) => project.name === name),
      ),
      link: {
        label: isIt
          ? `Tutte le ${publications.length} pubblicazioni`
          : `All ${publications.length} publications`,
        to: "/portfolio?tab=publications",
      },
    },
    sections: isIt
      ? [
          {
            heading: "Quando la blockchain ha senso",
            body: "La blockchain è utile quando più parti devono basarsi sugli stessi dati senza doversi fidare l'una dell'altra, oppure quando bisogna dimostrare che un documento non è stato modificato.\n\nI casi che incontriamo più spesso sono la tracciabilità di filiera, la notarizzazione di documenti con data certa, i registri di audit per la conformità e le regole eseguite in automatico da uno smart contract.\n\nSe il vostro caso non ha queste esigenze ve lo diciamo, e vi proponiamo una soluzione tradizionale, più semplice ed economica.",
          },
          {
            heading: "Cosa facciamo",
            body: "Lavoriamo su notarizzazione, tracciabilità di eventi, identità digitale e controllo degli accessi, e integriamo wallet e pagamenti in criptovaluta.\n\nPer ogni progetto definiamo cosa va registrato sulla blockchain e cosa resta fuori, quale rete usare, quanto costerà ogni transazione e come il sistema si collega a quelli che avete già.\n\nFormiamo anche il vostro team, in modo che sappia leggere e verificare le prove registrate e gestire i casi particolari. Alla consegna trovate documentazione tecnica, monitoraggio e un piano di manutenzione.",
          },
          {
            heading: "Come valutiamo un progetto",
            body: "Prima di sviluppare verifichiamo se esiste un obbligo legale o di audit, quanti soggetti sono coinvolti, quante registrazioni servono ogni giorno, quale costo per transazione è accettabile e quali dati devono restare privati.",
          },
        ]
      : [
          {
            heading: "When blockchain makes sense",
            body: "Blockchain is useful when several parties need to rely on the same data without having to trust each other, or when you need to prove that a document has not been altered.\n\nThe cases we meet most often are supply-chain traceability, document notarisation with a reliable timestamp, audit trails for compliance and rules executed automatically by a smart contract.\n\nIf your case has none of these needs we will tell you, and propose a traditional solution that is simpler and cheaper.",
          },
          {
            heading: "What we do",
            body: "We work on notarisation, event traceability, digital identity and access control, and we integrate wallets and crypto payments.\n\nFor each project we define what is recorded on the blockchain and what stays off it, which network to use, what each transaction will cost and how the system connects to the ones you already have.\n\nWe also train your team, so that they can read and verify the recorded proofs and handle edge cases. At handover you get technical documentation, monitoring and a maintenance plan.",
          },
          {
            heading: "How we assess a project",
            body: "Before building we check whether there is a legal or audit requirement, how many parties are involved, how many records are written each day, what cost per transaction is acceptable and which data must stay private.",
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
                "Pagamenti con wallet crypto per clienti esteri, con ricevuta registrata sulla blockchain.",
            },
          ]
        : [
            {
              title: "Food & agriculture traceability",
              description:
                "Every step in the supply chain is recorded and can be verified by the end consumer too.",
            },
            {
              title: "Contract notarisation",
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
                "Crypto wallet payments for international clients, with a receipt recorded on the blockchain.",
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
              desc: "Verifichiamo requisiti, soggetti coinvolti e costi per transazione.",
              deliverable: "Analisi di fattibilità",
            },
            {
              number: "02",
              title: "Prototipo",
              desc: "Realizziamo una prima versione su una rete di test, così il flusso si può provare senza costi reali.",
              deliverable: "Prototipo funzionante sulla rete di test",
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
              desc: "We check requirements, parties involved and cost per transaction.",
              deliverable: "Feasibility analysis",
            },
            {
              number: "02",
              title: "Prototype",
              desc: "We build a first version on a test network, so the flow can be tried without real costs.",
              deliverable: "Working prototype on the test network",
            },
            {
              number: "03",
              title: "Integration",
              desc: "We connect the solution to your systems, put it live on the main network and train your team.",
              deliverable: "Production system and documentation",
            },
            {
              number: "04",
              title: "Monitoring",
              desc: "We keep an eye on transactions, costs and system behaviour, and step in when needed.",
              deliverable: "Monitoring and support",
            },
          ],
    },
    faq: {
      title: isIt
        ? "Domande frequenti su blockchain e web3"
        : "Blockchain & Web3 FAQ",
      items: isIt
        ? [
            {
              title: "La nostra azienda ha bisogno della blockchain?",
              content:
                "Spesso non serve: la blockchain ha senso quando servono tracciabilità, notarizzazione o verificabilità da parte di terzi, e se il problema si risolve con un database tradizionale ve lo diciamo.",
            },
            {
              title: "Quanto costa integrare la blockchain?",
              content:
                "Dipende dal caso d'uso: un proof of concept richiede di solito qualche settimana di lavoro, e dopo una call gratuita di valutazione vi mandiamo un preventivo dettagliato.",
            },
            {
              title: "Quale blockchain usate?",
              content:
                "Scegliamo la rete in base al caso: Ethereum quando conta la massima sicurezza, Polygon o Arbitrum per contenere i costi, reti private quando i dati sono sensibili, e vi spieghiamo il motivo della scelta.",
            },
            {
              title: "I nostri clienti devono avere un wallet crypto?",
              content:
                "Non necessariamente, perché possiamo nascondere la parte blockchain dietro un'interfaccia tradizionale e i vostri clienti usano il sistema senza dover gestire un wallet.",
            },
            {
              title: "È sicuro?",
              content:
                "La sicurezza dipende soprattutto da come viene scritto il codice degli smart contract e da come vengono custodite le chiavi, per questo ne teniamo conto fin dalla progettazione e, per i contratti più delicati, si può prevedere un audit esterno.",
            },
          ]
        : [
            {
              title: "Does our business need blockchain?",
              content:
                "Often it does not: blockchain makes sense when you need traceability, notarisation or third-party verifiability, and if a traditional database solves the problem we tell you.",
            },
            {
              title: "How much does blockchain integration cost?",
              content:
                "It depends on the use case: a proof of concept usually takes a few weeks of work, and after a free assessment call we send you a detailed quote.",
            },
            {
              title: "Which blockchain do you use?",
              content:
                "We choose the network for the case: Ethereum when security matters most, Polygon or Arbitrum to keep costs down, private networks for sensitive data, and we explain why.",
            },
            {
              title: "Do our customers need a crypto wallet?",
              content:
                "Not necessarily, because we can hide the blockchain layer behind a conventional interface, so your customers use the system without having to manage a wallet.",
            },
            {
              title: "Is it secure?",
              content:
                "Security depends mostly on how the smart contract code is written and how keys are stored, so we take both into account from the design stage and, for the most sensitive contracts, an external audit can be planned.",
            },
          ],
    },
    cta: {
      title: isIt
        ? "Valutiamo insieme il vostro caso."
        : "Let's look at your use case.",
      subtitle: isIt
        ? "In 20 minuti capiamo se la blockchain risolve il vostro problema."
        : "In 20 minutes we work out whether blockchain solves your problem.",
      buttonText: isIt ? "Prenotate una call gratuita" : "Book a free call",
    },
  };

  return <ServicePageLayout content={content} />;
}
