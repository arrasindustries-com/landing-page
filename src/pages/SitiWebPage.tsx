import { MessageSquare } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { SITE_ORIGIN } from "@/config/site";
import { websites } from "@/lib/projects";
import ServicePageLayout, {
  type ServicePageContent,
} from "./ServicePageLayout";

/** Anchor of the example block, target of the second hero button. */
const EXAMPLES_ID = "esempi";

const websitesFrames = [
  "/assets/websites/Websites_1.webp",
  "/assets/websites/Websites_2.webp",
  "/assets/websites/Websites_3.webp",
  "/assets/websites/Websites_4.webp",
  "/assets/websites/Websites_5.webp",
];

export default function SitiWebPage() {
  const { language } = useLanguage();
  const isIt = language === "it";
  // One site is shown with a sentence about it; several are listed as they are.
  const singleSite = websites.length === 1 ? websites[0] : undefined;

  const content: ServicePageContent = {
    seo: {
      titleIt: "Creazione Siti Web per Aziende e PMI | Arras Industries",
      titleEn: "Business Website Design & Development | Arras Industries",
      descriptionIt:
        "Realizziamo siti web per aziende e PMI, veloci e impostati per la SEO tecnica, con moduli di contatto e analytics configurati prima della pubblicazione.",
      descriptionEn:
        "We build fast websites for businesses and SMEs, with technical SEO, contact forms and analytics set up before launch.",
      keywordsIt: [
        "realizzazione siti web aziendali",
        "sviluppo siti web aziendali",
        "agenzia web per PMI",
        "seo tecnica per siti web",
        "sviluppatore web Italia",
        "ottimizzazione conversioni sito",
        "lead generation sito aziendale",
      ],
      keywordsEn: [
        "business website development",
        "website design for SMBs",
        "technical SEO for websites",
        "conversion-focused web design",
        "lead generation website",
        "web development agency for businesses",
        "performance optimized websites",
      ],
      path: "/siti-web",
      ogImagePath: "/images/og/siti-web.jpg",
      jsonLd: [
        {
          "@type": "Service",
          "@id": `${SITE_ORIGIN}/siti-web#service`,
          name: isIt
            ? "Creazione Siti Web Professionali"
            : "Professional Website Development",
          description: isIt
            ? "Creazione siti web professionali per aziende e PMI con SEO, lead generation e performance ottimizzate."
            : "Professional website creation for businesses and SMEs with SEO, lead generation, and optimised performance.",
          provider: {
            "@type": "Organization",
            "@id": `${SITE_ORIGIN}/#organization`,
          },
          serviceType: isIt ? "Sviluppo siti web" : "Website development",
          areaServed: "IT",
          url: `${SITE_ORIGIN}/siti-web`,
        },
      ],
    },
    hero: {
      icon: <MessageSquare className="h-4 w-4" />,
      breadcrumb: isIt ? "Siti web" : "Websites",
      title: isIt
        ? "Siti web pensati per farvi ricevere contatti e richieste di preventivo."
        : "Websites designed to bring you enquiries and quote requests.",
      subtitle: isIt
        ? "Di solito un sito è online in 3-5 settimane. Il preventivo arriva dopo una call gratuita, con un prezzo fisso per ciascuna fase."
        : "A site is usually live in 3-5 weeks. The quote follows a free call and gives a fixed price for each phase.",
      image: websitesFrames[0],
      animationFrames: websitesFrames,
      secondaryAction: {
        label: isIt ? "Guardate un sito realizzato" : "See a site we have built",
        to: `#${EXAMPLES_ID}`,
      },
    },
    proof: {
      id: EXAMPLES_ID,
      placement: "beforeSections",
      title: singleSite
        ? isIt
          ? "Un sito che abbiamo realizzato"
          : "A site we have built"
        : isIt
          ? "Siti che abbiamo realizzato"
          : "Websites we have built",
      websites,
      // With one site the websites tab would show the same card again, so the
      // link goes to the software projects.
      link: singleSite
        ? {
            label: isIt
              ? "Guardate anche i progetti software"
              : "See our software projects too",
            to: "/portfolio",
          }
        : { label: "Portfolio", to: "/portfolio?tab=websites" },
    },
    sections: isIt
      ? [
          {
            heading: "Come si forma il preventivo",
            body: "Il costo dipende dagli obiettivi e dalla complessità del sito. Ne parliamo in una call gratuita di 20 minuti e poi vi mandiamo un preventivo dettagliato, con un prezzo fisso per ciascuna fase.\n\nDi solito servono una settimana di analisi e 2-4 di design e sviluppo; un semplice sito vetrina richiede meno tempo.\n\nPossiamo aiutarvi a scegliere e configurare hosting e dominio; come gestirli lo concordiamo nel preventivo.",
          },
          {
            heading: "Cosa ricevete",
            body: "Un sito che funziona su telefono e computer, con meta tag, sitemap, dati strutturati e pagine dei servizi pensate per le ricerche dei vostri clienti.\n\nModuli di contatto, analytics e tracciamento delle conversioni sono configurati prima della pubblicazione, e se fate campagne pubblicitarie aggiungiamo landing page dedicate.\n\nPrima di mettere il sito online verifichiamo i tempi di caricamento e i Core Web Vitals.\n\nPotete aggiornare testi e immagini da soli: le sezioni sono modificabili e vi diamo formazione e documentazione.",
          },
          {
            heading: "A cosa serve il sito",
            body: "Prima di disegnare le pagine decidiamo con voi cosa deve portare il sito: richieste di preventivo, prenotazioni o contatti.\n\nPoi definiamo a chi vi rivolgete, cosa cercano su Google e quali contenuti servono, e da qui ricaviamo la struttura delle pagine.",
          },
          {
            heading: "Come capiamo se funziona",
            body: "Teniamo sotto controllo tre numeri: le visite da Google sulle ricerche che vi interessano, le richieste ricevute e la qualità dei contatti.\n\nConfrontiamo questi numeri prima e dopo la pubblicazione, su periodi simili, per decidere dove intervenire.",
          },
        ]
      : [
          {
            heading: "How the quote is worked out",
            body: "The cost depends on the goals and complexity of the site. We go through them on a free 20-minute call, then send you a detailed quote with a fixed price for each phase.\n\nIt usually takes one week for analysis and 2-4 for design and build; a simple showcase site takes less time.\n\nWe can help you choose and set up hosting and a domain; how they are managed is agreed in the quote.",
          },
          {
            heading: "What you get",
            body: "A site that works on phone and desktop, with meta tags, sitemap, structured data and service pages built around what your customers search for.\n\nContact forms, analytics and conversion tracking are set up before launch, and if you run ad campaigns we add dedicated landing pages.\n\nBefore the site goes live we check loading times and Core Web Vitals.\n\nYou can update text and images yourselves: the sections are editable and we give you training and documentation.",
          },
          {
            heading: "What the website is for",
            body: "Before designing any page we agree with you on what the site should bring in: quote requests, bookings or enquiries.\n\nWe then define who you are talking to, what they search for on Google and which content is needed, and from this we derive the page structure.",
          },
          {
            heading: "How we know it works",
            body: "We track three numbers: Google traffic on the searches that matter to you, the enquiries received and the quality of the leads.\n\nWe compare these numbers before and after launch, over similar periods, to decide where to make changes.",
          },
        ],
    useCases: {
      title: isIt ? "Per chi è pensato" : "Who it's for",
      items: isIt
        ? [
            {
              title: "Attività locali",
              description:
                "Per ristoranti, negozi e studi, un sito che porta prenotazioni e contatti da chi cerca nella vostra zona.",
            },
            {
              title: "Aziende B2B",
              description:
                "Siti con moduli di richiesta, casi di studio e landing page per le campagne commerciali.",
            },
            {
              title: "Professionisti",
              description:
                "Portfolio online e sistema di prenotazione degli appuntamenti.",
            },
            {
              title: "Startup e nuovi brand",
              description:
                "Sito, SEO tecnica e analytics pronti per il lancio di un nuovo marchio.",
            },
            {
              title: "E-commerce leggero",
              description:
                "Catalogo prodotti, carrello e pagamenti integrati per chi vende online un numero contenuto di articoli.",
            },
            {
              title: "Associazioni e no-profit",
              description:
                "Siti informativi con moduli di iscrizione, calendario degli eventi e raccolta fondi.",
            },
          ]
        : [
            {
              title: "Local businesses",
              description:
                "For restaurants, shops and studios, a site that brings bookings and contacts from people searching nearby.",
            },
            {
              title: "B2B companies",
              description:
                "Sites with enquiry forms, case studies and landing pages for sales campaigns.",
            },
            {
              title: "Professionals",
              description:
                "An online portfolio and an appointment booking system.",
            },
            {
              title: "Startups & new brands",
              description:
                "Website, technical SEO and analytics ready for a new brand launch.",
            },
            {
              title: "Light e-commerce",
              description:
                "Product catalogue, cart and integrated payments for businesses selling a small range of items online.",
            },
            {
              title: "Associations & nonprofits",
              description:
                "Informational sites with sign-up forms, an events calendar and fundraising.",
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
              desc: "Definiamo gli obiettivi del sito e la struttura delle pagine.",
              deliverable: "Struttura delle pagine e preventivo",
            },
            {
              number: "02",
              title: "Design e sviluppo",
              desc: "Disegniamo e sviluppiamo le pagine, e potete seguire il lavoro su un sito di prova.",
              deliverable: "Sito di prova da rivedere",
            },
            {
              number: "03",
              title: "Pubblicazione",
              desc: "Controlliamo velocità e SEO tecnica, colleghiamo analytics e moduli di contatto e mettiamo il sito online.",
              deliverable: "Sito online",
            },
            {
              number: "04",
              title: "Assistenza",
              desc: "Aggiorniamo contenuti e pagine e guardiamo i dati per capire cosa migliorare.",
              deliverable: "Aggiornamenti e assistenza",
            },
          ]
        : [
            {
              number: "01",
              title: "Analysis",
              desc: "We set the site's goals and the page structure.",
              deliverable: "Page structure and quote",
            },
            {
              number: "02",
              title: "Design and build",
              desc: "We design and build the pages, and you can follow the work on a preview site.",
              deliverable: "Preview site to review",
            },
            {
              number: "03",
              title: "Launch",
              desc: "We check speed and technical SEO, connect analytics and contact forms, and put the site live.",
              deliverable: "Live site",
            },
            {
              number: "04",
              title: "Support",
              desc: "We update content and pages and look at the data to see what to improve.",
              deliverable: "Updates and support",
            },
          ],
    },
    faq: {
      title: isIt ? "Domande frequenti sui siti web" : "Website FAQ",
      items: isIt
        ? [
            {
              title: "Quanto costa un sito web professionale?",
              content:
                "Dipende dagli obiettivi e dalla complessità del sito: dopo una call gratuita vi mandiamo un preventivo dettagliato, con un prezzo fisso per ciascuna fase.",
            },
            {
              title: "Il sito sarà ottimizzato per Google?",
              content:
                "Sì, ogni sito comprende la SEO tecnica e on-page: struttura semantica, meta tag, sitemap, caricamento rapido e testi scritti per le ricerche del vostro settore.",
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
              title: "Include anche hosting e dominio?",
              content:
                "Possiamo aiutarvi a sceglierli e a configurarli; come gestirli lo concordiamo nel preventivo.",
            },
          ]
        : [
            {
              title: "How much does a professional website cost?",
              content:
                "It depends on the goals and complexity of the site: after a free call we send a detailed quote with a fixed price for each phase.",
            },
            {
              title: "Will the site be optimised for Google?",
              content:
                "Yes, every site includes technical and on-page SEO: semantic structure, meta tags, sitemap, fast loading and copy written around the searches in your sector.",
            },
            {
              title: "Can we update the content ourselves?",
              content:
                "Yes, we build sites with editable sections and give you training and documentation so you can update text and images on your own.",
            },
            {
              title: "How long until launch?",
              content:
                "It usually takes 3-5 weeks: one of analysis and 2-4 of design and development. A simple showcase site takes less time.",
            },
            {
              title: "Does it include hosting and domain?",
              content:
                "We can help you choose and set them up; how they are managed is agreed in the quote.",
            },
          ],
    },
    cta: {
      title: isIt ? "Progettiamo il vostro sito." : "Let's plan your website.",
      subtitle: isIt
        ? "In 20 minuti capiamo cosa vi serve e in che tempi."
        : "In 20 minutes we work out what you need and by when.",
      buttonText: isIt ? "Prenotate una call gratuita" : "Book a free call",
    },
  };

  return <ServicePageLayout content={content} />;
}
