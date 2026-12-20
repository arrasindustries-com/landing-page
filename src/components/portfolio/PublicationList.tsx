import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ExternalLink } from "@/components/ExternalLink";
import {
  groupPublications,
  publicationTypeLabels,
  type Publication,
  type PublicationType,
} from "@/lib/publications";
import type { Language } from "@/lib/translations";
import { cn } from "@/lib/utils";

type Filter = PublicationType | "all";

/** Button of the type filter, with the number of papers it shows. */
function FilterButton({
  label,
  count,
  pressed,
  onPress,
}: {
  label: string;
  count: number;
  pressed: boolean;
  onPress: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onPress}
      className={cn(
        "ui inline-flex min-h-11 items-center gap-2 border px-4 transition-colors duration-150",
        pressed
          ? "border-[var(--text)] bg-[var(--text)] text-[var(--page-bg)]"
          : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]",
      )}
    >
      {label}
      <span className="num font-normal">{count}</span>
    </button>
  );
}

/** One paper: year, title (the link when the paper has a page), authors, venue, DOI. */
function PublicationItem({ pub }: { pub: Publication }) {
  return (
    <li
      className={cn(
        "relative isolate grid gap-x-6 gap-y-1 border-b border-[var(--border)] py-6 sm:grid-cols-[3.5rem_minmax(0,1fr)_1.25rem]",
        pub.url &&
          "group before:absolute before:inset-y-0 before:-inset-x-4 before:-z-10 before:transition-colors before:duration-150 hover:before:bg-[var(--surface)] has-[a:focus-visible]:before:bg-[var(--surface)]",
      )}
    >
      <div className="ui num pt-0.5 text-[var(--text-soft)]">{pub.year}</div>
      <div className="min-w-0">
        <h4 className="max-w-[60ch] text-[1.125rem] leading-[1.35] [text-wrap:pretty]">
          {pub.url ? (
            <ExternalLink
              href={pub.url}
              className="outline-none after:absolute after:inset-y-0 after:-inset-x-4 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-[var(--focus)]"
            >
              {pub.title}
            </ExternalLink>
          ) : (
            pub.title
          )}
        </h4>
        <p className="body-sm mt-2 text-[var(--text)]">{pub.authors.join(", ")}</p>
        <p className="body-sm mt-1 text-[var(--text-muted)]">{pub.venue}</p>
        {pub.doi ? (
          <p className="label mt-2 break-all font-sans text-[var(--text-soft)]">DOI {pub.doi}</p>
        ) : null}
      </div>
      {pub.url ? (
        <ArrowUpRight
          aria-hidden
          className="absolute right-0 top-6 h-4 w-4 text-[var(--text-soft)] transition-colors duration-150 group-hover:text-[var(--accent)] sm:static sm:mt-1 sm:justify-self-end"
        />
      ) : null}
    </li>
  );
}

/**
 * The publications, grouped by type with the newest first, and a filter
 * that narrows the list to one type.
 */
export function PublicationList({
  publications,
  language,
  filterLabel,
  allLabel,
}: {
  publications: Publication[];
  language: Language;
  /** Accessible name of the filter. */
  filterLabel: string;
  allLabel: string;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const groups = groupPublications(publications);
  const shown = groups.filter((group) => filter === "all" || group.type === filter);

  return (
    <>
      <div role="group" aria-label={filterLabel} className="flex flex-wrap gap-2">
        <FilterButton
          label={allLabel}
          count={publications.length}
          pressed={filter === "all"}
          onPress={() => setFilter("all")}
        />
        {groups.map((group) => (
          <FilterButton
            key={group.type}
            label={publicationTypeLabels[group.type][language]}
            count={group.items.length}
            pressed={filter === group.type}
            onPress={() => setFilter(group.type)}
          />
        ))}
      </div>

      <div className="mt-10 space-y-14 md:mt-12 md:space-y-16">
        {shown.map((group) => (
          <div key={group.type} className="grid gap-x-12 gap-y-5 lg:grid-cols-12">
            <h3 className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:col-span-3 lg:self-start">{publicationTypeLabels[group.type][language]}</h3>
            <ul className="border-t border-[var(--border)] lg:col-span-9">
              {group.items.map((pub) => (
                <PublicationItem key={pub.title} pub={pub} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
