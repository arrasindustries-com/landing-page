export type Project = {
  /** Display name of the project. */
  name: string;
  /** Logo or screenshot path (e.g. "/images/projects/foo.png"). Optional: a name-initial fallback is shown when missing. */
  image?: string;
  /** Short description, bilingual. */
  description: { it: string; en: string };
  /** External page opened when the card is clicked (devpost, site, etc.). */
  url: string;
  /** GitHub repository, optional. */
  repo?: string;
  /** Live demo / app URL, optional. */
  demo?: string;
};

// Add new projects here. Only `name`, `description`, and `url` are required.
export const projects: Project[] = [
  {
    name: "PQ Liquid Wallet",
    // Drop a logo at public/images/projects/pq-liquid-wallet.png and uncomment:
    image: "/images/projects/pq-liquid-wallet.jpg",
    description: {
      it: "Wallet post-quantum per la rete Liquid, con chiavi e firme resistenti ai computer quantistici, pensato per custodire asset nel lungo periodo.",
      en: "A post-quantum wallet for the Liquid network, with quantum-resistant keys and signatures, designed for long-term asset custody.",
    },
    url: "https://devpost.com/software/pq-liquid-wallet",
    repo: "https://github.com/smeneguz/pq-liquid-wallet",
  },
  {
    name: "Knaut",
    image: "/images/projects/knaut-icon.webp",
    description: {
      it: "Sistema interoperabile di controllo e notarizzazione per le Electronic Bills of Lading (eBL), che permette di trasferire i documenti tra piattaforme diverse in modo sicuro e di verificarli contro le frodi su un layer di settlement neutrale (IOTA Move).",
      en: "An interoperable control and notarization system for electronic Bills of Lading (eBL), which lets documents move securely between platforms and be checked against fraud on a neutral settlement layer (IOTA Move).",
    },
    url: "https://knaut.org/",
    repo: "https://github.com/smeneguz/portus",
    demo: "https://portus-five.vercel.app/",
  },
  {
    name: "DAO Portal",
    image: "/images/projects/dao-portal.webp",
    description: {
      it: "Piattaforma di analytics per le DAO che raccoglie e visualizza i KPI della governance on-chain, con dashboard per la singola DAO, confronti tra più DAO e analisi del grado di decentralizzazione.",
      en: "An analytics platform for DAOs that tracks and visualizes on-chain governance KPIs, with dashboards for each DAO, comparisons across DAOs and an analysis of how decentralized they are.",
    },
    url: "http://130.192.84.45:8080/",
    repo: "https://github.com/smeneguz/dao-portal",
  },
];

export type Website = {
  /** Client or project name. */
  name: string;
  /** Screenshot of the live site (16:10 works best). */
  image: string;
  /** What the site is for, bilingual. */
  description: { it: string; en: string };
  /** Live URL. */
  url: string;
};

// Showcase websites ("siti vetrina") built by Arras Industries.
export const websites: Website[] = [
  {
    name: "Molinazzo",
    image: "/images/projects/molinazzo.jpg",
    description: {
      it: "Sito bilingue, in italiano e inglese, per il progetto di recupero di un vecchio mulino nella Valle del Curone, vicino a Milano, con galleria fotografica, presentazione del progetto, FAQ e donazioni via PayPal ed Ethereum.",
      en: "A bilingual Italian and English website for the restoration of an old water mill in the Valle del Curone, near Milan, with a photo gallery, a presentation of the project, FAQ and donations via PayPal and Ethereum.",
    },
    url: "https://molinazzo.org/",
  },
];
