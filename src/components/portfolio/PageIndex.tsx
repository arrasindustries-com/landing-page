import { Link } from "react-router-dom";
import { ArrowDown } from "lucide-react";

/** One entry of the in-page index. */
export interface PageIndexItem {
  /** Id of the section the entry jumps to. */
  id: string;
  label: string;
}

/**
 * Index of the sections of a long page: a ruled row of anchor links. The
 * layout scrolls to the target below the fixed header and moves focus there.
 */
export function PageIndex({ label, items }: { label: string; items: PageIndexItem[] }) {
  return (
    <nav aria-label={label}>
      <ul className="grid gap-x-12 md:grid-cols-3">
        {items.map((item) => (
          <li key={item.id} className="border-b border-[var(--border)]">
            <Link
              to={{ hash: `#${item.id}` }}
              className="group flex min-h-14 items-center justify-between gap-4 py-3"
            >
              <span className="text-[1.0625rem] font-medium leading-snug text-[var(--text)] underline decoration-transparent decoration-1 underline-offset-[6px] transition-colors duration-150 group-hover:decoration-[var(--accent-bright)]">
                {item.label}
              </span>
              <ArrowDown
                aria-hidden
                className="h-4 w-4 shrink-0 text-[var(--text-soft)] transition-colors duration-150 group-hover:text-[var(--accent)]"
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
