/**
 * schema.org nodes of the portfolio and About pages, built from the data
 * files. Pure functions: the origin and the language come from the caller.
 */
import { LANGUAGE_TAG, type Language } from "@/lib/translations";
import type { Project, Website } from "@/lib/projects";
import { doiUrl, type Publication, type PublicationType } from "@/lib/publications";
import type { TeamMember } from "@/lib/team";
import type { JsonLdNode } from "@/seo/pageSeo";

/**
 * Type of the work a publication is part of. isPartOf expects a creative
 * work, so a conference or workshop is described through its proceedings
 * and not as an Event.
 */
const CONTAINER_TYPE: Record<PublicationType, string> = {
  journal: "Periodical",
  conference: "CreativeWork",
  workshop: "CreativeWork",
  chapter: "Book",
  preprint: "CreativeWork",
};

function publicationNode(pub: Publication): JsonLdNode {
  return {
    "@type": "ScholarlyArticle",
    headline: pub.title,
    author: pub.authors.map((name) => ({ "@type": "Person", name })),
    isPartOf: { "@type": CONTAINER_TYPE[pub.type], name: pub.venue },
    datePublished: String(pub.year),
    ...(pub.doi ? { sameAs: doiUrl(pub.doi) } : {}),
    ...(pub.url ? { url: pub.url } : {}),
  };
}

/** CollectionPage node listing websites, projects and publications. */
export function portfolioSchema(input: {
  origin: string;
  language: Language;
  name: string;
  websites: Website[];
  projects: Project[];
  publications: Publication[];
}): JsonLdNode[] {
  const { origin, language } = input;
  return [
    {
      "@type": "CollectionPage",
      "@id": `${origin}/portfolio#portfolio`,
      url: `${origin}/portfolio`,
      name: input.name,
      inLanguage: LANGUAGE_TAG[language],
      hasPart: [
        ...input.websites.map((site) => ({
          "@type": "WebSite",
          name: site.name,
          description: site.description[language],
          url: site.url,
        })),
        ...input.projects.map((project) => ({
          "@type": "SoftwareSourceCode",
          name: project.name,
          description: project.description[language],
          ...(project.repo ? { codeRepository: project.repo } : {}),
          url: project.url,
        })),
        ...input.publications.map(publicationNode),
      ],
    },
  ];
}

function personNode(person: TeamMember, origin: string): JsonLdNode {
  return {
    "@type": "Person",
    "@id": `${origin}/about#${person.id}`,
    name: person.name,
    jobTitle: person.jobTitle,
    image: `${origin}${person.portrait}`,
    worksFor: { "@id": `${origin}/#organization` },
    // A degree is a credential, not an organisation the person attended.
    hasCredential: person.credentials.map((name) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name,
    })),
    knowsAbout: person.knowsAbout,
    ...(person.links?.length ? { sameAs: person.links.map((link) => link.url) } : {}),
  };
}

/**
 * AboutPage node, one Person node per team member and the members of the
 * site-wide Organization node (merged into it by @id).
 */
export function aboutSchema(input: {
  origin: string;
  language: Language;
  name: string;
  team: TeamMember[];
}): JsonLdNode[] {
  const { origin, team } = input;
  const reference = (person: TeamMember) => ({ "@id": `${origin}/about#${person.id}` });
  const founders = team.filter((person) => person.founder);
  return [
    {
      "@type": "AboutPage",
      "@id": `${origin}/about#about`,
      url: `${origin}/about`,
      name: input.name,
      inLanguage: LANGUAGE_TAG[input.language],
      about: { "@id": `${origin}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${origin}/#organization`,
      ...(founders.length ? { founder: founders.map(reference) } : {}),
      member: team.map(reference),
    },
    ...team.map((person) => personNode(person, origin)),
  ];
}
