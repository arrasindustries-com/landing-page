import { ExternalLink } from "@/components/ExternalLink";
import type { TeamMember } from "@/lib/team";
import type { Language } from "@/lib/translations";

/* Pixel size of the portrait files (4:5) and width of the small version. */
const PORTRAIT_WIDTH = 800;
const PORTRAIT_HEIGHT = 1000;
const PORTRAIT_SMALL_WIDTH = 400;
/* Width of the picture box at each layout, for the browser's file choice. */
const PORTRAIT_SIZES = "(min-width: 1024px) 400px, (min-width: 640px) 144px, 104px";

/**
 * One person of the studio: portrait, name, role and bio, plus the profile
 * links when the data has them. The three portraits share crop, ratio and
 * full greyscale, so they read as a set. The box is square and shows the
 * upper part of the 4:5 file, so name and role stay on the first screen.
 * Below 1024px the portrait sits beside the name.
 */
export function TeamCard({
  person,
  language,
  portraitAlt,
}: {
  person: TeamMember;
  language: Language;
  portraitAlt: string;
}) {
  return (
    <article className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-end gap-x-5 gap-y-5 sm:grid-cols-[9rem_minmax(0,1fr)] lg:block">
      <div className="aspect-square overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
        <img
          src={person.portrait}
          srcSet={`${person.portraitSmall} ${PORTRAIT_SMALL_WIDTH}w, ${person.portrait} ${PORTRAIT_WIDTH}w`}
          sizes={PORTRAIT_SIZES}
          alt={portraitAlt}
          width={PORTRAIT_WIDTH}
          height={PORTRAIT_HEIGHT}
          decoding="async"
          className="h-full w-full object-cover object-[center_20%] grayscale [[data-theme=dark]_&]:brightness-[0.86]"
        />
      </div>
      <div className="lg:mt-6">
        <h2 className="text-[1.375rem] leading-[1.2] lg:text-[1.5rem]">{person.name}</h2>
        <p className="ui mt-1.5 text-[var(--text-muted)]">{person.role}</p>
      </div>
      <div className="col-span-2 border-t border-[var(--border)] pt-5 lg:mt-5">
        <p className="body-sm text-[var(--text-muted)]">{person.bio[language]}</p>
        {person.links?.length ? (
          <ul className="mt-4 flex flex-wrap gap-x-6">
            {person.links.map((link) => (
              <li key={link.url}>
                <ExternalLink
                  href={link.url}
                  className="ui inline-flex min-h-11 items-center text-[var(--text)] underline decoration-[var(--border)] decoration-1 underline-offset-[6px] transition-colors duration-150 hover:decoration-[var(--accent-bright)]"
                >
                  {link.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
