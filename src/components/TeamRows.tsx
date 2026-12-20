import { ArrowLink } from "@/components/Ui";
import { team } from "@/lib/team";

/* Pixel size of the square thumbnail as shown. */
const THUMB_SIZE = 56;

/**
 * The people of the studio as ruled rows: a small greyscale photo, name and
 * role, then a link to the About page.
 */
export function TeamRows({ linkLabel, className }: { linkLabel: string; className?: string }) {
  return (
    <div className={className}>
      <ul className="border-t border-[var(--border)]">
        {team.map((person) => (
          <li
            key={person.id}
            className="flex items-center gap-4 border-b border-[var(--border)] py-3"
          >
            <img
              src={person.thumb}
              alt=""
              width={THUMB_SIZE}
              height={THUMB_SIZE}
              loading="lazy"
              className="h-14 w-14 shrink-0 border border-[var(--border)] object-cover grayscale"
            />
            <div>
              <div className="text-base font-semibold text-[var(--text)]">{person.name}</div>
              <div className="label mt-0.5 font-normal text-[var(--text-muted)]">{person.role}</div>
            </div>
          </li>
        ))}
      </ul>
      <ArrowLink to="/about" className="mt-3">
        {linkLabel}
      </ArrowLink>
    </div>
  );
}
