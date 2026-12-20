/**
 * Figures the pages print next to a claim, counted from the data files so a
 * number on the site is never typed by hand.
 */
import { projects } from "@/lib/projects";
import { publications } from "@/lib/publications";

/** Name of a counted figure, as used in the content files. */
export type WorkCount = "publications" | "openSourceProjects";

export const WORK_COUNTS: Record<WorkCount, number> = {
  publications: publications.length,
  openSourceProjects: projects.filter((project) => project.repo).length,
};
