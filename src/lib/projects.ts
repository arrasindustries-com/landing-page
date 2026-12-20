import { doiUrl } from "@/lib/publications";

/** What the work is: a website the studio built or one of its own open-source projects. */
export type ProjectKind = "website" | "research";

/**
 * How the picture fills its tile: a screenshot covers it from the top, a
 * logo is shown whole on the tile background.
 */
export type ProjectImageFit = "cover" | "contain";

export type Project = {
  /** Display name of the project. */
  name: string;
  kind: ProjectKind;
  /** Screenshot or logo under /images/projects. Optional. */
  image?: string;
  /** Defaults to "cover" (a screenshot). */
  imageFit?: ProjectImageFit;
  /** Short description, bilingual. */
  description: { it: string; en: string };
  /** Main page of the project, opened from its title. */
  url: string;
  /** GitHub repository, optional. */
  repo?: string;
  /** Live demo / app URL, optional. */
  demo?: string;
  /** DOI of the paper that describes the project, as listed in publications.ts. */
  paperDoi?: string;
};

// Add new projects here. Only `name`, `kind`, `description` and `url` are required.
export const projects: Project[] = [
  {
    name: "Knaut",
    kind: "research",
    image: "/images/projects/knaut-screen.webp",
    description: {
      it: "Sistema interoperabile per il controllo e la notarizzazione delle polizze di carico elettroniche (eBL). Permette di trasferire i documenti tra piattaforme diverse e di verificarne l'autenticità su un livello di regolamento neutrale basato su IOTA Move.",
      en: "An interoperable control and notarization system for electronic bills of lading (eBL). Documents move between platforms and their authenticity is checked on a neutral settlement layer built on IOTA Move.",
    },
    url: "https://knaut.org/",
    repo: "https://github.com/smeneguz/portus",
    demo: "https://portus-five.vercel.app/",
    paperDoi: "10.1109/COMPSAC69091.2026.00411",
  },
  {
    name: "PQ Liquid Wallet",
    kind: "research",
    image: "/images/projects/pq-liquid-wallet.jpg",
    imageFit: "contain",
    description: {
      it: "Wallet per la rete Liquid con chiavi e firme post-quantum, pensato per custodire asset nel lungo periodo.",
      en: "A wallet for the Liquid network with post-quantum keys and signatures, designed for long-term asset custody.",
    },
    url: "https://devpost.com/software/pq-liquid-wallet",
    repo: "https://github.com/smeneguz/pq-liquid-wallet",
  },
  {
    name: "DAO Portal",
    kind: "research",
    image: "/images/projects/dao-portal-screen.webp",
    description: {
      it: "Piattaforma di analytics per le DAO che raccoglie e visualizza i KPI della governance on-chain, con dashboard per la singola DAO, confronti tra più DAO e analisi del grado di decentralizzazione.",
      en: "An analytics platform for DAOs that tracks and visualizes on-chain governance KPIs, with dashboards for each DAO, comparisons across DAOs and an analysis of how decentralized they are.",
    },
    url: "https://github.com/smeneguz/dao-portal",
    repo: "https://github.com/smeneguz/dao-portal",
  },
];

export type Website = {
  /** Name of the site or of the project it serves. */
  name: string;
  kind: ProjectKind;
  /** Screenshot of the live site, 16:10. */
  image: string;
  /** What the site is for, bilingual. */
  description: { it: string; en: string };
  /** Live URL. */
  url: string;
};

// Websites built by Arras Industries.
export const websites: Website[] = [
  {
    name: "Molinazzo",
    kind: "website",
    image: "/images/projects/molinazzo-screen.webp",
    description: {
      it: "Sito bilingue, in italiano e inglese, per il progetto di recupero di un vecchio mulino nella Valle del Curone, vicino a Milano, con galleria fotografica, presentazione del progetto, FAQ e donazioni via PayPal ed Ethereum.",
      en: "A bilingual Italian and English website for the restoration of an old water mill in the Valle del Curone, near Milan, with a photo gallery, a project overview, an FAQ and donations via PayPal and Ethereum.",
    },
    url: "https://molinazzo.org/",
  },
];

/** What an outbound link of a project leads to. */
export type WorkLinkKind = "page" | "repo" | "demo" | "paper";

/** One outbound link of a project, ready to print. */
export interface WorkLink {
  kind: WorkLinkKind;
  url: string;
  /** What the link prints: the address without scheme, or the DOI of a paper. */
  display: string;
}

/** Host name of a URL without "www.". */
export function hostName(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

/** Shortens a URL to what a reader needs to recognise it: host and path. */
export function displayUrl(url: string): string {
  return `${hostName(url)}${new URL(url).pathname.replace(/\/$/, "")}`;
}

/**
 * Lists the distinct places a project can be seen, in reading order: its
 * page, the live demo, the source code, the paper. A page that is the
 * repository itself is listed once, as the repository.
 */
export function workLinks(work: Pick<Project, "url" | "repo" | "demo" | "paperDoi">): WorkLink[] {
  const candidates: Array<{ kind: WorkLinkKind; url: string | undefined }> = [
    { kind: "page", url: work.url === work.repo ? undefined : work.url },
    { kind: "demo", url: work.demo },
    { kind: "repo", url: work.repo },
  ];
  const links = candidates.flatMap(({ kind, url }) =>
    url ? [{ kind, url, display: displayUrl(url) }] : [],
  );
  // A paper is recognised by its DOI, so that is what the link prints.
  return work.paperDoi
    ? [...links, { kind: "paper", url: doiUrl(work.paperDoi), display: work.paperDoi }]
    : links;
}
