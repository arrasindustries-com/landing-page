import { MessageSquare } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ServicePageLayout, {
  type ServicePageContent,
} from "./ServicePageLayout";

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

  const content: ServicePageContent = {
    seo: {
      titleIt: "Creazione Siti Web per Aziende e PMI | Arras Industries",
      titleEn: "Business Website Design & Development | Arras Industries",
      descriptionIt:
        "Realizziamo siti web per aziende e PMI, veloci, curati e impostati per la SEO tecnica, con moduli di contatto e analytics configurati prima della pubblicazione.",
      descriptionEn:
        "We build fast, well-crafted websites for businesses and SMBs, with technical SEO, contact forms and analytics set up before launch.",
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
          "@id": "https://arrasindustries.com/siti-web#service",
          name: isIt
            ? "Creazione Siti Web Professionali"
            : "Professional Website Development",
          description: isIt
            ? "Creazione siti web professionali per aziende e PMI con SEO, lead generation e performance ottimizzate."
            : "Professional website creation for businesses and SMBs with SEO, lead generation, and optimized performance.",
          provider: {
            "@type": "Organization",
            "@id": "https://arrasindustries.com/#organization",
          },
          serviceType: isIt ? "Sviluppo siti web" : "Website development",
          areaServed: "IT",
          url: "https://arrasindustries.com/siti-web",
        },
      ],
    },
    hero: {
      icon: <MessageSquare className="h-4 w-4" />,
      breadcrumb: isIt ? "Siti web" : "Websites",
      title: isIt
        ? "Siti web pensati per farvi ricevere richieste di contatto e preventivi."
        : "Websites designed to bring you contact requests and quote inquiries.",
      subtitle: isIt
        ? "Realizziamo siti veloci e curati, facili da trovare su Google, che spiegano subito cosa fate e rendono semplice contattarvi a chi è interessato."
        : "We build fast, well-crafted websites that are easy to find on Google, explain what you do at a glance and make it simple for interested people to get in touch.",
      image: websitesFrames[0],
      animationFrames: websitesFrames,
    },
    sections: isIt
      ? [
          {
            heading: "A cosa serve il sito",
            body: "Un sito aziendale ha un compito preciso, che può essere portare richieste di preventivo, prenotazioni o contatti qualificati, e va deciso prima di disegnare qualsiasi pagina.\n\nPer questo partiamo dal percorso di chi visita il sito, cioè da dove arriva, cosa cerca e cosa lo convince a scrivervi, e organizziamo le pagine in modo che ciascuna porti al passo successivo.\n\nPrima di sviluppare definiamo a chi vi rivolgete, cosa cercano su Google e quali contenuti servono, così il sito resta snello e ogni pagina ha una funzione.",
          },
          {
            heading: "Cosa ricevete",
            body: "Ricevete un sito veloce e curato su telefono e computer, con la struttura tecnica che serve a Google, cioè meta tag, sitemap, dati strutturati e pagine dei servizi costruite attorno alle ricerche dei vostri clienti.\n\nModuli di contatto, analytics e tracciamento delle conversioni sono configurati prima della pubblicazione, e se fate campagne pubblicitarie aggiungiamo landing page dedicate.\n\nPrima di mettere il sito online verifichiamo i tempi di caricamento e i Core Web Vitals.",
          },
          {
            heading: "Come capiamo se funziona",
            body: "Teniamo sotto controllo pochi numeri, cioè le visite da Google sulle ricerche che vi interessano, le richieste ricevute e la qualità dei contatti.\n\nConfrontando il prima e il dopo su periodi simili si vede cosa ha funzionato e dove conviene intervenire.",
          },
        ]
      : [
          {
            heading: "What the website is for",
            body: "A business website has a specific job, such as bringing in quote requests, bookings or qualified inquiries, and that job has to be decided before any page is designed.\n\nThat is why we start from the visitor's path, meaning where they come from, what they are looking for and what convinces them to get in touch, and we organize the pages so that each one leads to the next step.\n\nBefore building we define who you are talking to, what they search for on Google and which content is needed, so the site stays lean and every page has a purpose.",
          },
          {
            heading: "What you get",
            body: "You get a fast, well-crafted site on phone and desktop, with the technical structure Google needs, meaning metadata, sitemap, structured data and service pages built around what your customers search for.\n\nContact forms, analytics and conversion tracking are set up before launch, and if you run ad campaigns we add dedicated landing pages.\n\nBefore the site goes live we check loading times and Core Web Vitals.",
          },
          {
            heading: "How we know it works",
            body: "We keep an eye on a few numbers, namely Google traffic on the searches that matter to you, the inquiries received and the quality of the leads.\n\nComparing before and after over similar periods shows what worked and where it is worth making changes.",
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
                "Portfolio online e sistema di prenotazione per presentare il proprio lavoro e ricevere appuntamenti.",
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
                "Sites with inquiry forms, case studies and landing pages for sales campaigns.",
            },
            {
              title: "Professionals",
              description:
                "An online portfolio and booking system to present your work and receive appointments.",
            },
            {
              title: "Startups & new brands",
              description:
                "Website, technical SEO and analytics ready for a new brand launch.",
            },
            {
              title: "Light e-commerce",
              description:
                "Product catalog, cart and integrated payments for businesses selling a small range of items online.",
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
              desc: "Capiamo a chi vi rivolgete, cosa cercano su Google e cosa deve portare il sito: preventivi, prenotazioni o contatti.",
              deliverable: "Struttura delle pagine e preventivo",
            },
            {
              number: "02",
              title: "Design e sviluppo",
              desc: "Disegniamo le pagine e le sviluppiamo in modo che siano veloci e leggibili su telefono e computer, e potete seguire il lavoro mentre avanza.",
              deliverable: "Sito di prova da rivedere",
            },
            {
              number: "03",
              title: "Pubblicazione",
              desc: "Controlliamo velocità e SEO tecnica, colleghiamo analytics e moduli di contatto e mettiamo il sito online.",
              deliverable: "Sito online, pronto da misurare",
            },
            {
              number: "04",
              title: "Cura nel tempo",
              desc: "Aggiorniamo contenuti e pagine e guardiamo i dati per capire cosa migliorare.",
              deliverable: "Aggiornamenti e assistenza",
            },
          ]
        : [
            {
              number: "01",
              title: "Analysis",
              desc: "We work out who you are talking to, what they search for on Google and what the site should bring in: quotes, bookings or inquiries.",
              deliverable: "Page structure and quote",
            },
            {
              number: "02",
              title: "Design and build",
              desc: "We design the pages and build them to be fast and readable on phone and desktop, and you can follow the work as it progresses.",
              deliverable: "Preview site to review",
            },
            {
              number: "03",
              title: "Launch",
              desc: "We check speed and technical SEO, connect analytics and contact forms, and put the site live.",
              deliverable: "Live site, ready to measure",
            },
            {
              number: "04",
              title: "Ongoing care",
              desc: "We update content and pages and look at the data to see what to improve.",
              deliverable: "Updates and support",
            },
          ],
    },
    faq: {
      title: isIt ? "Domande frequenti sui siti web" : "Website FAQ",
      subtitle: isIt
        ? "Le domande che ci fanno più spesso prima di iniziare un progetto."
        : "The questions we are asked most often before a project starts.",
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
                "Sì, ogni sito comprende la SEO tecnica e on-page, quindi struttura semantica, meta tag, sitemap, tempi di caricamento ridotti e testi scritti attorno alle ricerche del vostro settore.",
            },
            {
              title: "Posso aggiornare i contenuti da solo?",
              content:
                "Sì, costruiamo siti con sezioni modificabili e vi diamo formazione e documentazione per aggiornare testi e immagini in autonomia.",
            },
            {
              title: "Quanto tempo serve per il lancio?",
              content:
                "Di solito servono 3-5 settimane, cioè una settimana di analisi e 2-4 settimane di design e sviluppo, mentre per un semplice sito vetrina i tempi sono più brevi.",
            },
            {
              title: "Include anche hosting e dominio?",
              content:
                "Vi aiutiamo a sceglierli e a configurarli, e hosting e dominio restano intestati a voi, senza vincoli con noi.",
            },
          ]
        : [
            {
              title: "How much does a professional website cost?",
              content:
                "It depends on the goals and complexity of the site: after a free call we send a detailed quote with a fixed price for each phase.",
            },
            {
              title: "Will the site be optimized for Google?",
              content:
                "Yes, every site includes technical and on-page SEO, which covers semantic structure, meta tags, sitemap, fast loading and copy written around the searches in your sector.",
            },
            {
              title: "Can I update content myself?",
              content:
                "Yes, we build sites with editable sections and give you training and documentation so you can update text and images on your own.",
            },
            {
              title: "How long until launch?",
              content:
                "It usually takes 3-5 weeks, with one week of analysis and 2-4 weeks of design and development, while a simple showcase site takes less time.",
            },
            {
              title: "Does it include hosting and domain?",
              content:
                "We help you choose and set them up, and hosting and domain stay in your name, with no ties to us.",
            },
          ],
    },
    cta: {
      title: isIt ? "Progettiamo il vostro sito." : "Let's plan your website.",
      subtitle: isIt
        ? "In una breve call capiamo a chi vi rivolgete, cosa deve fare il sito e in che tempi vi serve."
        : "In a short call we find out who you are talking to, what the site needs to do and when you need it.",
      buttonText: isIt ? "Prenota una call gratuita" : "Book a free call",
    },
  };

  return <ServicePageLayout content={content} />;
}
