import { GraduationCap } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { SITE_ORIGIN } from "@/config/site";
import { BLOCKCHAIN_FRAMES } from "@/lib/frames";
import { featuredPublications } from "@/lib/publications";
import ServicePageLayout, {
  type ServicePageContent,
} from "./ServicePageLayout";

/**
 * Training for companies: blockchain and, as a smaller part, AI courses for
 * SMEs. Number of courses, length, format and price are not known, so the
 * page states none of them.
 */
export default function FormazionePage() {
  const { language } = useLanguage();
  const isIt = language === "it";
  const serviceName = isIt
    ? "Formazione aziendale su blockchain e intelligenza artificiale"
    : "Blockchain and AI training for companies";

  const content: ServicePageContent = {
    seo: {
      titleIt: "Formazione Blockchain e AI per Aziende | Arras Industries",
      titleEn: "Blockchain and AI Training for Companies | Arras Industries",
      descriptionIt:
        "Formazione per aziende: la blockchain spiegata in parole semplici e corsi di intelligenza artificiale per PMI, da zero a un livello avanzato. Si parte da una call gratuita.",
      descriptionEn:
        "Training for companies: blockchain explained in plain words and AI courses for SMEs, from beginner to advanced level. It starts with a free call.",
      keywordsIt: [
        "formazione blockchain aziende",
        "corso blockchain per dipendenti",
        "formazione blockchain aziendale",
        "corsi intelligenza artificiale PMI",
        "formazione AI aziende",
        "adozione AI in azienda",
      ],
      keywordsEn: [
        "blockchain training for companies",
        "corporate blockchain training",
        "AI courses for SMEs",
        "AI adoption at work",
      ],
      path: "/formazione",
      jsonLd: [
        {
          "@type": "Service",
          "@id": `${SITE_ORIGIN}/formazione#service`,
          name: serviceName,
          provider: {
            "@id": `${SITE_ORIGIN}/#organization`,
          },
          serviceType: serviceName,
          areaServed: "IT",
          url: `${SITE_ORIGIN}/formazione`,
        },
      ],
    },
    hero: {
      icon: <GraduationCap className="h-4 w-4" />,
      breadcrumb: isIt ? "Formazione" : "Training",
      title: isIt
        ? "Formazione per aziende su blockchain e intelligenza artificiale."
        : "Blockchain and AI training for companies.",
      subtitle: isIt
        ? "Per voi e per i vostri dipendenti: la blockchain spiegata in parole semplici e corsi di intelligenza artificiale per le PMI."
        : "For you and your staff: blockchain explained in plain words, and AI courses for SMEs.",
      image: BLOCKCHAIN_FRAMES[0],
      animationFrames: BLOCKCHAIN_FRAMES,
      secondaryAction: {
        label: isIt
          ? "Avete già un progetto blockchain?"
          : "Already have a blockchain project?",
        to: "/web3",
      },
    },
    sections: isIt
      ? [
          {
            heading: "La blockchain in parole semplici",
            body: "Una blockchain è un registro digitale: molti computer ne conservano la stessa copia e nessun ente lo custodisce da solo. Quello che viene scritto non si può correggere di nascosto, perché le altre copie mostrerebbero la differenza.\n\nA un'azienda è utile quando più parti devono basarsi sugli stessi dati senza doversi fidare l'una dell'altra, oppure quando bisogna dimostrare che un documento non è stato modificato.",
          },
          {
            heading: "Cosa imparate sulla blockchain",
            body: "Si comincia da quando la blockchain serve a un'azienda e quando basta un database tradizionale. Spesso non serve, e saperlo prima evita una spesa.\n\nPoi spieghiamo i termini che incontrerete, come notarizzazione, tracciabilità, smart contract e wallet, e come si controlla che un dato registrato sulla blockchain non sia stato modificato.\n\nI corsi li teniamo noi, a volte con il sostegno delle università e dei centri di ricerca in cui facciamo ricerca e didattica.",
          },
          {
            heading: "Corsi di intelligenza artificiale per le PMI",
            body: "Teniamo anche corsi sull'intelligenza artificiale per le piccole e medie imprese. Si parte da zero e si arriva a un livello avanzato; una parte è dedicata a come adottare l'AI nel lavoro.",
          },
          {
            heading: "Come si organizza la formazione",
            body: "Raccontateci in una call gratuita di 20 minuti chi deve partecipare, da quale livello parte e cosa deve saper fare alla fine. Poi vi proponiamo come organizzare la formazione, sulla blockchain o sull'intelligenza artificiale.",
          },
        ]
      : [
          {
            heading: "Blockchain in plain words",
            body: "A blockchain is a digital register kept as identical copies on many computers, with no single organisation in charge of it. Once something is written, it cannot be quietly changed, because the other copies would show the difference.\n\nIt is useful to a company when several parties have to rely on the same data without having to trust each other, or when you need to prove that a document has not been altered.",
          },
          {
            heading: "What the blockchain training covers",
            body: "We start with when a company needs blockchain and when an ordinary database will do. Often it does not need one, and knowing that in advance saves money.\n\nThen we go through the terms you will come across, such as notarisation, traceability, smart contract and wallet, and how to check that data recorded on the blockchain has not been altered.\n\nWe teach the courses ourselves, sometimes with the support of the universities and research centres where we do research and teaching.",
          },
          {
            heading: "AI courses for SMEs",
            body: "We also run AI courses for small and medium-sized businesses. They start from scratch and go up to an advanced level, and they also cover adopting AI at work.",
          },
          {
            heading: "How the training is organised",
            body: "On a free 20-minute call, tell us who will take part, what level they are starting from and what they need to be able to do at the end. We then suggest how to organise the training, whether on blockchain or on AI.",
          },
        ],
    proof: {
      id: "pubblicazioni",
      // The intro names the subjects of the two papers marked
      // featuredOn "formazione": change it if that selection changes.
      title: isIt
        ? "Le nostre pubblicazioni sulla blockchain"
        : "Our publications on blockchain",
      intro: isIt
        ? "Il nostro tech lead ha un dottorato su blockchain e DLT. Questi articoli riguardano due temi vicini alla formazione: quando la blockchain serve a un'organizzazione e come rendere più comprensibili gli smart contract."
        : "Our tech lead holds a PhD in blockchain and DLT. These papers deal with two topics close to the training: when an organisation needs blockchain, and how to make smart contracts easier to understand.",
      publications: featuredPublications("formazione"),
      link: {
        label: isIt ? "Tutte le pubblicazioni" : "All publications",
        to: "/portfolio?tab=publications",
      },
    },
    faq: {
      title: isIt ? "Domande frequenti sulla formazione" : "Training FAQ",
      items: isIt
        ? [
            {
              title: "Quanto dura e quanto costa?",
              content:
                "Dipende da chi partecipa e da cosa deve imparare: ne parliamo in una call gratuita di 20 minuti.",
            },
            {
              title:
                "La formazione sulla blockchain ha senso anche se non abbiamo un progetto?",
              content:
                "Sì. Serve anche a capire se un progetto vi conviene: se il problema si risolve con un database tradizionale, ve lo diciamo.",
            },
            {
              title:
                "Per i corsi sull'intelligenza artificiale servono conoscenze di partenza?",
              content:
                "No, si parte da zero: nella call ci dite a che punto siete.",
            },
          ]
        : [
            {
              title: "How long does it take and what does it cost?",
              content:
                "It depends on who takes part and what they need to learn: we talk it through on a free 20-minute call.",
            },
            {
              title: "Is the blockchain training worth it if we have no project?",
              content:
                "Yes. It also helps you judge whether a project is worth doing: if an ordinary database solves the problem, we will tell you.",
            },
            {
              title: "Do the AI courses require any prior knowledge?",
              content:
                "No, they start from scratch: on the call you tell us where you are starting from.",
            },
          ],
    },
    cta: {
      title: isIt
        ? "Parliamo della vostra formazione."
        : "Let's talk about your training.",
      subtitle: isIt
        ? "In 20 minuti capiamo chi deve partecipare e cosa deve imparare."
        : "In 20 minutes we work out who needs to learn what.",
      buttonText: isIt ? "Prenotate una call gratuita" : "Book a free call",
    },
  };

  return <ServicePageLayout content={content} />;
}
