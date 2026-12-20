export type PublicationType =
  | "journal"
  | "conference"
  | "workshop"
  | "chapter"
  | "preprint";

export type Publication = {
  /** Full paper title. */
  title: string;
  /** Authors in order. */
  authors: string[];
  /** Journal, conference or book name. */
  venue: string;
  year: number;
  type: PublicationType;
  /** Link to the paper (IEEE, ACM, DOI, arXiv, ...). Optional: some works have no public page. */
  url?: string;
  /** DOI without the https://doi.org/ prefix, optional. */
  doi?: string;
  /**
   * Service pages that show this paper in their research block, each with
   * the paper's position on that page (1 = first).
   */
  featuredOn?: Partial<Record<FeaturedPage, number>>;
};

/** Service pages that can feature a selection of publications. */
export type FeaturedPage = "web3" | "formazione";

// Render order of the type groups on the Publications tab.
export const publicationTypeOrder: PublicationType[] = [
  "journal",
  "conference",
  "workshop",
  "chapter",
  "preprint",
];

export const publicationTypeLabels: Record<
  PublicationType,
  { it: string; en: string }
> = {
  journal: { it: "Riviste", en: "Journals" },
  conference: { it: "Conferenze", en: "Conferences" },
  workshop: { it: "Workshop", en: "Workshops" },
  chapter: { it: "Capitoli di libro", en: "Book chapters" },
  preprint: { it: "Preprint", en: "Preprints" },
};

// Add new publications here. Only `url` and `doi` are optional.
export const publications: Publication[] = [
  {
    title:
      "Integrating a DLT-Based Data Marketplace with IDSA for a Unified Energy Dataspace: Towards Silo-Free Energy Data Exchange within GAIA-X",
    authors: [
      "Silvio Meneguzzo",
      "Alfredo Favenza",
      "Valentina Gatteschi",
      "Claudio Schifanella",
    ],
    venue:
      "2023 5th Conference on Blockchain Research & Applications for Innovative Networks and Services (BRAINS)",
    year: 2023,
    type: "conference",
    url: "https://doi.org/10.1109/BRAINS59668.2023.10316796",
    doi: "10.1109/BRAINS59668.2023.10316796",
  },
  {
    title:
      "Exploring the Potential of Energy Data Marketplaces: an Approach based on the Ocean Protocol",
    authors: [
      "Silvio Meneguzzo",
      "Alfredo Favenza",
      "Valentina Gatteschi",
      "Claudio Schifanella",
    ],
    venue:
      "2023 IEEE 47th Annual Computers, Software, and Applications Conference (COMPSAC), ICT4SmartGrid Workshop",
    year: 2023,
    type: "workshop",
    url: "https://doi.org/10.1109/COMPSAC57700.2023.00229",
    doi: "10.1109/COMPSAC57700.2023.00229",
  },
  {
    title:
      "Shaping the Future of Energy Markets: Federated Systems and Blockchain Synergy",
    authors: [
      "Silvio Meneguzzo",
      "Stefano Bergia",
      "Alfredo Favenza",
      "Claudio Schifanella",
      "Alessandro Mozzato",
      "Valentina Gatteschi",
    ],
    venue:
      "2024 IEEE 48th Annual Computers, Software, and Applications Conference (COMPSAC), ICT4SmartGrid Workshop",
    year: 2024,
    type: "workshop",
    url: "https://doi.org/10.1109/COMPSAC61105.2024.00324",
    doi: "10.1109/COMPSAC61105.2024.00324",
  },
  {
    title: "Making Smart Contracts Easier To Understand",
    featuredOn: { formazione: 2 },
    authors: [
      "Emanuele Antonio Napoli",
      "Lorenzo Gangemi",
      "Silvio Meneguzzo",
      "Noemi Romani",
      "Valentina Gatteschi",
    ],
    venue:
      "2025 IEEE 49th Annual Computers, Software, and Applications Conference (COMPSAC), BlockDLT Workshop",
    year: 2025,
    type: "workshop",
    url: "https://doi.org/10.1109/COMPSAC65507.2025.00238",
    doi: "10.1109/COMPSAC65507.2025.00238",
  },
  {
    title: "A Game-Theoretic Incentive Model for DAO Governance",
    authors: ["Silvio Meneguzzo", "Rachele Pierri"],
    venue:
      "2025 IEEE 49th Annual Computers, Software, and Applications Conference (COMPSAC), BlockDLT Workshop",
    year: 2025,
    type: "workshop",
    url: "https://doi.org/10.1109/COMPSAC65507.2025.00232",
    doi: "10.1109/COMPSAC65507.2025.00232",
  },
  {
    title:
      "A Blockchain-Powered Digital Twin Architecture for Consumer-Centric Energy Systems",
    authors: [
      "Silvio Meneguzzo",
      "Nicolò Bertozzi",
      "Marco Sacchet",
      "Lucio Rocco Inglese",
      "Alfredo Favenza",
    ],
    venue:
      "2025 IEEE 49th Annual Computers, Software, and Applications Conference (COMPSAC), BlockDLT Workshop",
    year: 2025,
    type: "workshop",
    url: "https://doi.org/10.1109/COMPSAC65507.2025.00234",
    doi: "10.1109/COMPSAC65507.2025.00234",
  },
  {
    title:
      "Design and Evaluation of a Sub-8 Second Decentralised Marketplace for Energy Data",
    authors: [
      "Silvio Meneguzzo",
      "Alfredo Favenza",
      "Claudio Schifanella",
      "Alessandro Mozzato",
      "Stefano Leto",
    ],
    venue:
      "2025 IEEE 49th Annual Computers, Software, and Applications Conference (COMPSAC), BlockDLT Workshop",
    year: 2025,
    type: "workshop",
    url: "https://doi.org/10.1109/COMPSAC65507.2025.00233",
    doi: "10.1109/COMPSAC65507.2025.00233",
  },
  {
    title:
      "A Privacy-Preserving Blockchain Framework for Sustainable Supplier Evaluation in the Textile Industry",
    featuredOn: { web3: 4 },
    authors: [
      "Alberto Butera",
      "Noemi Romani",
      "Silvio Meneguzzo",
      "Valentina Gatteschi",
    ],
    venue:
      "Proceedings of the 2025 International Conference on Information Technology for Social Good",
    year: 2025,
    type: "conference",
    url: "https://doi.org/10.1145/3748699.3749769",
    doi: "10.1145/3748699.3749769",
  },
  {
    title:
      "Operationalising DAO Sustainability KPIs: A Multi-Chain Dashboard for Governance Analytics",
    authors: [
      "Silvio Meneguzzo",
      "Claudio Schifanella",
      "Valentina Gatteschi",
      "Giuseppe Destefanis",
    ],
    venue:
      "Proceedings of the 3rd IEEE/ACM Workshop on Software Engineering Challenges in Financial Firms (FinanSE @ ICSE 2026)",
    year: 2026,
    type: "workshop",
    url: "https://doi.org/10.1145/3786170.3788388",
    doi: "10.1145/3786170.3788388",
  },
  {
    title:
      "From Factory Floor to Digital Product Passport: A Dual-Chain NFT Architecture for Automotive Traceability",
    featuredOn: { web3: 3 },
    authors: ["Silvio Meneguzzo", "Alessandro Mozzato", "Alfredo Favenza"],
    venue:
      "2026 IEEE 50th Annual Computers, Software, and Applications Conference (COMPSAC), SESS Workshop",
    year: 2026,
    type: "workshop",
    url: "https://doi.org/10.1109/COMPSAC69091.2026.00308",
    doi: "10.1109/COMPSAC69091.2026.00308",
  },
  {
    title:
      "Measuring the Cost of Trust: Blockchain Integrity Verification Overhead in Energy Digital Twin Pipelines",
    authors: [
      "Silvio Meneguzzo",
      "Nicolò Bertozzi",
      "Marco Sacchet",
      "Alessandro Mozzato",
      "Alfredo Favenza",
    ],
    venue:
      "2026 IEEE 50th Annual Computers, Software, and Applications Conference (COMPSAC), ICT4SMARTGRID Workshop",
    year: 2026,
    type: "workshop",
    url: "https://doi.org/10.1109/COMPSAC69091.2026.00394",
    doi: "10.1109/COMPSAC69091.2026.00394",
  },
  {
    title:
      "Knaut: Resource-Oriented Control of Electronic Bills of Lading on IOTA Move",
    featuredOn: { web3: 2 },
    authors: [
      "Silvio Meneguzzo",
      "Stefano Leto",
      "Lucio Rocco Inglese",
      "Alessandro Mozzato",
    ],
    venue:
      "2026 IEEE 50th Annual Computers, Software, and Applications Conference (COMPSAC), SAPSE Workshop",
    year: 2026,
    type: "workshop",
    url: "https://doi.org/10.1109/COMPSAC69091.2026.00411",
    doi: "10.1109/COMPSAC69091.2026.00411",
  },
  {
    title:
      "The Illusion of Decentralised Governance: A Structural Analysis of 50 DAOs Across Eight Blockchain Networks",
    authors: [
      "Silvio Meneguzzo",
      "Beatrice Sara",
      "Claudio Schifanella",
      "Alfredo Favenza",
      "Danilo Bazzanella",
    ],
    venue:
      "Proceedings of the 8th Distributed Ledger Technology Workshop (DLT 2026), CEUR Workshop Proceedings Vol-4355",
    year: 2026,
    type: "workshop",
    url: "https://ceur-ws.org/Vol-4355/paper1.pdf",
  },
  {
    title:
      "Enabling Citizen Sustainable Behaviors in Urban Mobility through Blockchain and Tokenization",
    authors: [
      "Silvio Meneguzzo",
      "Elvis Gerardin Konjoh Selabi",
      "Alfredo Favenza",
      "Valentina Gatteschi",
      "Claudio Schifanella",
    ],
    venue: "Blockchain Technology in the Automotive Industry (CRC Press)",
    year: 2024,
    type: "chapter",
    url: "https://doi.org/10.1201/9781003450306-17",
    doi: "10.1201/9781003450306-17",
  },
  {
    title:
      "Blockchain for Data Marketplace: Enhancing Security, Privacy, and Trust",
    authors: [
      "Silvio Meneguzzo",
      "Alfredo Favenza",
      "Valentina Gatteschi",
      "Claudio Schifanella",
    ],
    venue:
      "5th Distributed Ledger Technology Workshop (DLT 2023), Bologna, oral communication",
    year: 2023,
    type: "workshop",
    url: "https://dltgroup.it/DLTWorkshop/PDF23/DLT_2023_paper_8298.pdf",
  },
  {
    title:
      "Blockchain or Not? An Auditable Decision Framework for Organisations",
    featuredOn: { web3: 1, formazione: 1 },
    authors: [
      "Silvio Meneguzzo",
      "Stefano Leto",
      "Noemi Romani",
      "Valentina Gatteschi",
      "Alfredo Favenza",
      "Claudio Schifanella",
    ],
    venue:
      "Proceedings of the 2026 International Conference on Information Technology for Social Good (GoodIT '26)",
    year: 2026,
    type: "conference",
    url: "https://doi.org/10.1145/3794786.3830760",
    doi: "10.1145/3794786.3830760",
  },
  {
    title: "Evaluating DAO Sustainability Through On-Chain Governance Metrics",
    featuredOn: { web3: 5 },
    authors: [
      "Silvio Meneguzzo",
      "Claudio Schifanella",
      "Valentina Gatteschi",
      "Giuseppe Destefanis",
    ],
    venue: "Blockchain: Research and Applications (Elsevier), article 100575",
    year: 2026,
    type: "journal",
    url: "https://doi.org/10.1016/j.bcra.2026.100575",
    doi: "10.1016/j.bcra.2026.100575",
  },
];

/** Publications featured on a service page, in the order set by `featuredOn`. */
export function featuredPublications(page: FeaturedPage): Publication[] {
  const rank = (pub: Publication) => pub.featuredOn?.[page] ?? 0;
  return publications
    .filter((pub) => rank(pub) > 0)
    .sort((a, b) => rank(a) - rank(b));
}
