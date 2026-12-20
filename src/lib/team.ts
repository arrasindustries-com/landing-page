/**
 * The three people of the studio, declared once and used by the home page,
 * the About page and the structured data.
 */
export interface TeamMember {
  /** Stable key, also usable in anchors. */
  id: string;
  name: string;
  /** Role shown under the name, the same in both languages. */
  role: string;
  /** Job title for schema.org Person. */
  jobTitle: string;
  /**
   * Portrait cut for the About page, 800x1000: the three are cropped from
   * the originals with the head at the same size and height, so they read
   * as one set.
   */
  portrait: string;
  /** The same portrait at 400x500, for narrow screens. */
  portraitSmall: string;
  /** Square thumbnail, 192x192, cut from the top of the portrait. */
  thumb: string;
  bio: { it: string; en: string };
  /** Public profile links; rendered only when present. */
  links?: { label: string; url: string }[];
  /** Named as founder in the structured data. */
  founder?: boolean;
  /** Degrees, in English, for schema.org hasCredential. */
  credentials: string[];
  /** Fields of work, in English, for schema.org knowsAbout. */
  knowsAbout: string[];
}

export const team: TeamMember[] = [
  {
    id: "silvio-meneguzzo",
    name: "Silvio Meneguzzo",
    role: "Software Architect · Tech Lead",
    jobTitle: "Software Architect, Tech Lead",
    portrait: "/images/team/silvio-portrait.webp",
    portraitSmall: "/images/team/silvio-portrait-400.webp",
    thumb: "/images/team/silvio-192.webp",
    // Wording restored by the owner: do not edit.
    bio: {
      it: "Ha un PhD in Computer Science nel Programma Nazionale su Blockchain e DLT, una laurea magistrale in ICT - Ingegneria delle Telecomunicazioni e una laurea triennale in Informatica. È il tech lead dello studio e si occupa di strategia di prodotto, architettura tecnica e priorità di sviluppo.",
      en: "He holds a PhD in Computer Science in the Italian National Program on Blockchain and DLT, an MSc in ICT - Telecommunications Engineering, and a BSc in Computer Science. He is the studio's tech lead and is responsible for product strategy, technical architecture and development priorities.",
    },
    credentials: [
      "PhD in Computer Science, Italian National Program on Blockchain and DLT",
      "MSc in ICT - Telecommunications Engineering",
      "BSc in Computer Science",
    ],
    knowsAbout: ["Software architecture", "Blockchain", "DLT", "Product strategy"],
    founder: true,
  },
  {
    id: "alessandro-mozzato",
    name: "Alessandro Mozzato",
    role: "Cybersecurity Engineer",
    jobTitle: "Cybersecurity Engineer",
    portrait: "/images/team/alessandro-portrait.webp",
    portraitSmall: "/images/team/alessandro-portrait-400.webp",
    thumb: "/images/team/alessandro-192.webp",
    bio: {
      it: "Si occupa della sicurezza delle applicazioni e delle infrastrutture: individua i punti di attacco e definisce le misure di protezione di ogni progetto. Ha una laurea triennale in Ingegneria Informatica e una magistrale in Cybersecurity.",
      en: "He works on application and infrastructure security: he identifies where a system can be attacked and specifies the protections each project needs. He holds a BSc in Computer Engineering and an MSc in Cybersecurity.",
    },
    credentials: ["BSc in Computer Engineering", "MSc in Cybersecurity"],
    knowsAbout: ["Application security", "Infrastructure security", "Cybersecurity"],
  },
  {
    id: "stefano-leto",
    name: "Stefano Leto",
    role: "Software Engineer",
    jobTitle: "Software Engineer",
    portrait: "/images/team/ste-portrait.webp",
    portraitSmall: "/images/team/ste-portrait-400.webp",
    thumb: "/images/team/ste-192.webp",
    bio: {
      it: "Sviluppa back end e front end delle applicazioni web, le integrazioni tra i moduli e l'infrastruttura blockchain dei progetti Web3. Ne segue anche la manutenzione. Ha una laurea triennale in Ingegneria Informatica e una magistrale in Cybersecurity.",
      en: "He builds the back end and front end of our web applications, the integrations between modules and the blockchain infrastructure of Web3 projects, and maintains them after release. He holds a BSc in Computer Engineering and an MSc in Cybersecurity.",
    },
    credentials: ["BSc in Computer Engineering", "MSc in Cybersecurity"],
    knowsAbout: ["Software development", "Technical integration", "Codebase maintenance"],
  },
];
