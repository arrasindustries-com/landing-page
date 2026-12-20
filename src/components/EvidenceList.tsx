import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** One statement and the page that proves it. */
export interface EvidenceItem {
  /** Figure printed large in brass before the text, when the statement has one. */
  figure?: string;
  text: string;
  /** Route (optionally with a hash) where the proof can be read. */
  to: string;
  /** Short name of the destination, shown at the right. */
  proof: string;
}

/**
 * Ruled list of facts about the studio. Each row is a link to the page where
 * the fact can be checked, so no figure stands without its source.
 */
export function EvidenceList({
  label,
  items,
  className,
}: {
  /** Accessible name of the list. */
  label: string;
  items: EvidenceItem[];
  className?: string;
}) {
  return (
    <ul
      aria-label={label}
      className={cn("grid grid-cols-[minmax(0,1fr)] gap-x-12 md:grid-cols-2", className)}
    >
      {items.map((item) => (
        <li key={item.text} className="border-b border-[var(--border)]">
          <Link
            to={item.to}
            // Every row has the same layout: the statement wraps, the proof
            // label stays at the right. Under 20rem of width (a narrow screen
            // with a large default font size) all rows stack instead.
            className="group flex min-h-16 flex-col items-start justify-center gap-x-6 gap-y-1 py-3 transition-colors duration-150 min-[20rem]:flex-row min-[20rem]:items-center min-[20rem]:justify-between"
          >
            <span className="flex min-w-0 items-baseline gap-3 text-[1.0625rem] font-medium leading-snug text-[var(--text)]">
              {item.figure ? (
                <span className="num min-w-[2.75rem] shrink-0 text-[1.375rem] font-semibold text-[var(--accent)]">
                  {item.figure}
                </span>
              ) : null}
              <span className="min-w-0">{item.text}</span>
            </span>
            <span
              className={cn(
                "label inline-flex shrink-0 items-center gap-1.5 text-[var(--text-muted)] transition-colors duration-150 group-hover:text-[var(--accent)]",
                // Stacked, it starts under the statement, past the figure column.
                item.figure && "pl-14 min-[20rem]:pl-0",
              )}
            >
              <span className="underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-150 group-hover:decoration-[var(--accent-bright)]">
                {item.proof}
              </span>
              <ArrowRight
                aria-hidden
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
