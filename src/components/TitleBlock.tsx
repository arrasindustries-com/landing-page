import { SITE, SITE_HOST } from "@/config/site";
import type { Translations } from "@/lib/translations";
import { cn } from "@/lib/utils";

const CELL_CLASS = "min-w-0 border-b border-r border-[var(--border-strong)] px-3 py-2.5 sm:px-4";
/* Under 360px half the block is narrower than the host name and than the
   type names: those two cells take the full width, so no value is split. */
const WIDE_CELL_CLASS = "col-span-2 min-[360px]:col-span-1";
const VALUE_CLASS = "num mt-0.5 text-[15px] font-medium text-[var(--text)]";

/**
 * Title block ("cartiglio") of the site, drawn like the one in the corner
 * of a technical drawing: four ruled cells filled with facts produced by
 * the build (revision and date come from vite.config.ts).
 */
export function TitleBlock({ labels }: { labels: Translations["footer"]["titleBlock"] }) {
  const cells = [
    { label: labels.document, value: SITE_HOST, cellClass: WIDE_CELL_CLASS },
    { label: labels.revision, value: __BUILD_REV__, cellClass: undefined },
    { label: labels.date, value: __BUILD_DATE__, cellClass: undefined },
  ];

  return (
    <dl
      aria-label={labels.label}
      className="grid grid-cols-2 border-l border-t border-[var(--border-strong)] sm:grid-cols-[auto_auto_auto_auto]"
    >
      {cells.map((cell) => (
        <div key={cell.label} className={cn(CELL_CLASS, cell.cellClass)}>
          <dt className="label text-[var(--text-muted)]">{cell.label}</dt>
          <dd className={VALUE_CLASS}>{cell.value}</dd>
        </div>
      ))}
      <div className={cn(CELL_CLASS, WIDE_CELL_CLASS)}>
        <dt className="label text-[var(--text-muted)]">{labels.type}</dt>
        <dd className={VALUE_CLASS}>
          {/* One family per line when the cell is narrow, never a split name. */}
          {SITE.typefaces.map((family, index) => (
            <span key={family} className="inline-block whitespace-nowrap">
              {family}
              {index < SITE.typefaces.length - 1 ? ",\u00a0" : ""}
            </span>
          ))}
        </dd>
      </div>
    </dl>
  );
}
