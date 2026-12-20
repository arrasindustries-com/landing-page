/**
 * Lookups for the proof block of the service pages. Projects are found by
 * name and papers by DOI, never by position, so reordering or extending the
 * data files does not change what a page shows.
 */
import { projects, websites, type Project, type Website } from "@/lib/projects";
import { doiUrl, publications, type Publication } from "@/lib/publications";

/** A project or a client website, as listed in src/lib/projects.ts. */
export type WorkItem = Project | Website;

/** Result of a lookup: what was found, in the order asked, and what was not. */
export interface Lookup<T> {
  found: T[];
  missing: string[];
}

function lookup<T>(keys: string[], find: (key: string) => T | undefined): Lookup<T> {
  const found: T[] = [];
  const missing: string[] = [];
  for (const key of keys) {
    const match = find(key);
    if (match) found.push(match);
    else missing.push(key);
  }
  return { found, missing };
}

/** Finds websites and projects by name, in the order given. */
export function findWork(names: string[]): Lookup<WorkItem> {
  const all: WorkItem[] = [...websites, ...projects];
  return lookup(names, (name) => all.find((item) => item.name === name));
}

/** Finds publications by DOI, in the order given. */
export function findPapers(dois: string[]): Lookup<Publication> {
  return lookup(dois, (doi) => publications.find((paper) => paper.doi === doi));
}

/** Address of a paper: its own link, or the DOI resolver when it has none. */
export function paperUrl(paper: Publication): string | undefined {
  return paper.url ?? (paper.doi ? doiUrl(paper.doi) : undefined);
}
