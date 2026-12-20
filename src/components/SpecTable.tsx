import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** One labelled cell of a SpecRow. */
export interface SpecRowColumn {
  /** Caption printed above the content, 13px. */
  label: string;
  content: ReactNode;
  /** Leave the column out below 768px, where the row is stacked. */
  hideOnMobile?: boolean;
}

/* Desktop column tracks by number of labelled columns: title, columns, arrow. */
const ROW_TRACKS: Record<number, string> = {
  1: "lg:grid-cols-[minmax(0,3fr)_minmax(0,8fr)_1.5rem]",
  2: "lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,4fr)_1.5rem]",
  3: "lg:grid-cols-[minmax(0,3fr)_minmax(0,3fr)_minmax(0,3fr)_minmax(0,3fr)_1.5rem]",
};

/**
 * Ruled row of a specification sheet: a title and up to three labelled
 * columns, stacked on small screens. With `to` the whole row is one link
 * (its accessible name is the title) and fills with the surface colour on
 * hover.
 */
export function SpecRow({
  title,
  columns,
  to,
  className,
}: {
  title: string;
  columns: SpecRowColumn[];
  /** Route the row links to. */
  to?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative isolate grid gap-x-8 gap-y-6 border-b border-[var(--border)] py-8 md:py-10",
        ROW_TRACKS[columns.length],
        // The fill sits on a layer wider than the row, so the text keeps its
        // alignment and the rules keep the width of the page grid.
        to &&
          "group before:absolute before:inset-y-0 before:-inset-x-4 before:-z-10 before:transition-colors before:duration-150 hover:before:bg-[var(--surface)] has-[a:focus-visible]:before:bg-[var(--surface)]",
        className,
      )}
    >
      <h3 className={to ? "pr-8 lg:pr-0" : undefined}>
        {to ? (
          <Link to={to} className="outline-none after:absolute after:inset-y-0 after:-inset-x-4 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-[var(--focus)]">
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      {columns.map((column) => (
        <div key={column.label} className={column.hideOnMobile ? "hidden md:block" : undefined}>
          <div className="label mb-2 text-[var(--text-soft)]">{column.label}</div>
          <div className="body-sm text-[var(--text-muted)]">{column.content}</div>
        </div>
      ))}
      {to ? (
        <ArrowUpRight
          aria-hidden
          className="absolute right-0 top-8 h-5 w-5 text-[var(--text-soft)] transition-colors duration-150 group-hover:text-[var(--accent)] md:top-10 lg:static lg:justify-self-end"
        />
      ) : null}
    </div>
  );
}

/**
 * Width of the phase column of a process table. On tablets it is a fixed
 * width that holds the longest phase name on one line beside its number;
 * from 1024px it is a share of the table, which is wider than that.
 */
export const SPEC_PHASE_COLUMN_CLASS = "md:w-[15.5rem] lg:w-[28%]";

/**
 * Row header of a process table: the number of the phase and its name. The
 * number keeps its width, so every name starts at the same place.
 */
export function SpecPhase({ number, name }: { number: number; name: string }) {
  return (
    <span className="flex items-baseline gap-4">
      <span aria-hidden className="num w-4 shrink-0 font-semibold text-[var(--accent)]">
        {number}
      </span>
      <span className="text-[1.25rem] font-semibold leading-tight tracking-[var(--tk-title)] text-[var(--text)]">
        {name}
      </span>
    </span>
  );
}

/** Column of a SpecTable. */
export interface SpecTableColumn {
  header: string;
  /** Classes for the header cell, typically a width from md up. */
  className?: string;
}

/** Row of a SpecTable: the first cell is the row header. */
export interface SpecTableRow {
  id: string;
  cells: ReactNode[];
}

/**
 * Ruled table with a header row. Below 768px each row stacks and every cell
 * keeps its column label as a caption (see `.spec-table` in index.css). The
 * ARIA roles are stated because the stacked layout changes the display type
 * of the table elements.
 */
export function SpecTable({
  caption,
  columns,
  rows,
  className,
}: {
  /** Name of the table, read by screen readers only. */
  caption: string;
  columns: SpecTableColumn[];
  rows: SpecTableRow[];
  className?: string;
}) {
  return (
    <table role="table" className={cn("spec-table", className)}>
      <caption className="sr-only">{caption}</caption>
      <thead role="rowgroup">
        <tr role="row">
          {columns.map((column) => (
            <th key={column.header} role="columnheader" scope="col" className={column.className}>
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((row) => (
          <tr key={row.id} role="row">
            {row.cells.map((cell, index) =>
              index === 0 ? (
                <th key={index} role="rowheader" scope="row">
                  {cell}
                </th>
              ) : (
                <td key={index} role="cell" data-label={columns[index]?.header}>
                  {cell}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
