import { ProjectImage } from "@/components/ProjectImage";
import { WorkLinkList } from "@/components/portfolio/WorkLinkList";
import { workLinks, type Project, type WorkLinkKind } from "@/lib/projects";
import type { Language } from "@/lib/translations";

/**
 * Ruled row of a research project: picture, name and description, then the
 * list of places where it can be checked (page, demo, code, paper).
 */
export function ResearchRow({
  project,
  language,
  kindLabel,
  linkLabels,
  imageAlt,
}: {
  project: Project;
  language: Language;
  /** Label of the kind of work, printed above the name. */
  kindLabel: string;
  linkLabels: Record<WorkLinkKind, string>;
  imageAlt: string;
}) {
  return (
    <li className="grid gap-x-10 gap-y-6 border-b border-[var(--border)] py-10 md:grid-cols-12 md:py-12">
      {project.image ? (
        <ProjectImage
          src={project.image}
          alt={imageAlt}
          fit={project.imageFit}
          className="md:col-span-5 lg:col-span-4"
        />
      ) : null}
      <div className="md:col-span-7 lg:col-span-4">
        <div className="label text-[var(--text-soft)]">{kindLabel}</div>
        <h3 className="mt-2">{project.name}</h3>
        <p className="body-sm mt-3 text-[var(--text-muted)]">{project.description[language]}</p>
      </div>
      <WorkLinkList
        links={workLinks(project)}
        labels={linkLabels}
        className="self-start md:col-span-7 md:col-start-6 lg:col-span-4 lg:col-start-auto"
      />
    </li>
  );
}
