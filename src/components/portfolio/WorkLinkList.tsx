import { ArrowUpRight } from "lucide-react";
import { ExternalLink } from "@/components/ExternalLink";
import type { WorkLink, WorkLinkKind } from "@/lib/projects";
import { cn } from "@/lib/utils";

/**
 * Ruled list of the places where a project can be seen: one row per link,
 * with a caption (what it is) and the address itself as the link text.
 */
export function WorkLinkList({
  links,
  labels,
  className,
}: {
  links: WorkLink[];
  /** Caption of each kind of link. */
  labels: Record<WorkLinkKind, string>;
  className?: string;
}) {
  return (
    <ul className={cn("border-t border-[var(--border)]", className)}>
      {links.map((link) => (
        <li key={link.kind} className="border-b border-[var(--border)]">
          <ExternalLink
            href={link.url}
            className="group relative z-10 grid min-h-14 grid-cols-[minmax(0,1fr)_1rem] items-center gap-x-3 py-2.5"
          >
            <span className="min-w-0">
              <span className="label block text-[var(--text-soft)]">{labels[link.kind]}</span>
              <span className="ui block break-words text-[var(--text)] underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-150 group-hover:decoration-[var(--accent-bright)]">
                {link.display}
              </span>
            </span>
            <ArrowUpRight
              aria-hidden
              className="h-4 w-4 text-[var(--text-soft)] transition-colors duration-150 group-hover:text-[var(--accent)]"
            />
          </ExternalLink>
        </li>
      ))}
    </ul>
  );
}
