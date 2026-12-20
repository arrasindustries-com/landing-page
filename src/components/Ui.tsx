import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Page gutter and maximum width shared by every section. */
export const SECTION = "mx-auto max-w-7xl px-4 md:px-6";

/**
 * Structural rule that opens a section: a 1px ink line with an 8px brass
 * square at its left end (see `.section-rule` in index.css).
 */
export function SectionRule({ className }: { className?: string }) {
  return <div aria-hidden className={cn("section-rule", className)} />;
}

/**
 * Top-of-page hero shared by every page: an optional breadcrumb and the
 * title on their own, then one row with the lead on the left and the actions
 * on the right. Type only, no entrance animation.
 */
export function PageHero({
  breadcrumb,
  breadcrumbLabel,
  title,
  description,
  actions,
  home = false,
}: {
  /** Plain navigation path above the title (service pages). */
  breadcrumb?: ReactNode;
  /** Accessible name of the breadcrumb, in the page language. */
  breadcrumbLabel?: string;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  /** Larger title scale, used by the home page only. */
  home?: boolean;
}) {
  return (
    <div>
      {breadcrumb ? (
        <nav aria-label={breadcrumbLabel} className="ui mb-6 text-[var(--text-muted)]">
          {breadcrumb}
        </nav>
      ) : null}
      <h1 className={home ? "h-hero max-w-[24ch]" : "max-w-[22ch]"}>{title}</h1>

      {description || actions ? (
        <div
          className={cn(
            "mt-8 grid gap-8 md:mt-10",
            actions && "lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16",
          )}
        >
          {description ? (
            <p className="lead max-w-[40rem] text-[var(--text-muted)]">{description}</p>
          ) : null}
          {actions ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">{actions}</div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Heading of a section: the structural rule, then the title on the left and
 * an optional note or link on the right.
 */
export function SectionHeading({
  title,
  aside,
  action,
  id,
  className,
}: {
  title: ReactNode;
  /** Short paragraph that qualifies the title. */
  aside?: ReactNode;
  /** Link shown at the right, level with the title. */
  action?: ReactNode;
  /** Id of the h2, for aria-labelledby on the section. */
  id?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <SectionRule />
      <div className="grid gap-x-12 gap-y-5 pt-8 md:pt-10 lg:grid-cols-12">
        <h2 id={id} className="max-w-[24ch] lg:col-span-7">
          {title}
        </h2>
        {aside || action ? (
          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:justify-end">
            {aside ? <p className="body text-[var(--text-muted)]">{aside}</p> : null}
            {action}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** Text link with an arrow, tall enough to tap (44px). */
export function ArrowLink({
  to,
  children,
  className,
}: {
  to: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={cn(
        "ui group inline-flex min-h-11 items-center gap-2 text-[var(--text)]",
        className,
      )}
    >
      <span className="underline decoration-[var(--border)] decoration-1 underline-offset-[6px] transition-colors duration-150 group-hover:decoration-[var(--accent-bright)]">
        {children}
      </span>
      <ArrowRight
        aria-hidden
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </Link>
  );
}
