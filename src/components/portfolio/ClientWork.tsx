import { ArrowUpRight } from "lucide-react";
import { ExternalLink } from "@/components/ExternalLink";
import { ProjectImage } from "@/components/ProjectImage";
import { displayUrl, type Website } from "@/lib/projects";
import type { Language } from "@/lib/translations";

/**
 * Large card of a website the studio built: the screenshot on the left, the
 * facts on the right. The whole card is one link, named by the title. The
 * section heading already says what kind of work it is.
 */
export function ClientWork({
  site,
  language,
  siteLabel,
  imageAlt,
}: {
  site: Website;
  language: Language;
  /** Caption of the address row. */
  siteLabel: string;
  imageAlt: string;
}) {
  return (
    <article className="group relative grid gap-x-12 gap-y-7 lg:grid-cols-12 lg:items-start">
      <ProjectImage src={site.image} alt={imageAlt} eager className="lg:col-span-7" />
      <div className="lg:col-span-5">
        <h3 className="text-[1.75rem] leading-[1.15] md:text-[2rem]">
          <ExternalLink
            href={site.url}
            className="outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[var(--focus)]"
          >
            {site.name}
          </ExternalLink>
        </h3>
        <p className="body mt-4 text-[var(--text-muted)]">{site.description[language]}</p>
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)_1.25rem] items-center gap-x-3 border-y border-[var(--border)] py-3">
          <span className="min-w-0">
            <span className="label block text-[var(--text-soft)]">{siteLabel}</span>
            <span className="ui block text-[var(--text)] underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-150 group-hover:decoration-[var(--accent-bright)]">
              {displayUrl(site.url)}
            </span>
          </span>
          <ArrowUpRight
            aria-hidden
            className="h-5 w-5 text-[var(--text-soft)] transition-colors duration-150 group-hover:text-[var(--accent)]"
          />
        </div>
      </div>
    </article>
  );
}
