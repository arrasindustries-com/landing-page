/* eslint-disable react-refresh/only-export-components */
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Scroll-reveal preset shared by every page. */
export const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
} as const;

const enter = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

/**
 * Infinite horizontal ticker in pure CSS (see `.marquee` in index.css).
 * Content is rendered twice so the loop is seamless. No runtime-injected
 * <style> tags: the production CSP blocks those.
 */
export function Marquee({
  children,
  paused = false,
}: {
  children: ReactNode;
  /** Stops the scroll (pause control, WCAG 2.2.2). */
  paused?: boolean;
}) {
  return (
    <div className="marquee" data-paused={paused}>
      <div className="marquee-track">{children}</div>
      <div className="marquee-track" aria-hidden>
        {children}
      </div>
    </div>
  );
}

/** Plain step number in the body face, tabular figures, brass. */
export function Index({
  n,
  className,
}: {
  n: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "num inline-block text-lg font-semibold leading-none text-[var(--accent)]",
        className,
      )}
    >
      {n}
    </span>
  );
}

/**
 * Small round pause/play button laid over animated media. Labels come from
 * the caller so they follow the page language.
 */
export function MotionToggle({
  paused,
  onToggle,
  pauseLabel,
  playLabel,
  className,
}: {
  paused: boolean;
  onToggle: () => void;
  pauseLabel: string;
  playLabel: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={paused ? playLabel : pauseLabel}
      title={paused ? playLabel : pauseLabel}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-full before:absolute before:-inset-0.5 before:rounded-full bg-[rgba(26,32,44,0.78)] text-[#e2e8f0] backdrop-blur-sm transition-colors duration-300 hover:bg-[#1a202c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2e8f0]",
        className,
      )}
    >
      {paused ? (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
          <path d="M4 2.5v11l9-5.5z" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
          <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" />
        </svg>
      )}
    </button>
  );
}

/**
 * Top-of-page hero shared by every page: an optional breadcrumb and the
 * title on their own, then one aligned row with the description on the left and actions on
 * the right.
 */
export function PageHero({
  breadcrumb,
  title,
  description,
  actions,
  size = "lg",
}: {
  /** Plain navigation path above the title (service pages). */
  breadcrumb?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  size?: "lg" | "xl";
}) {
  return (
    <div>
      <motion.div {...enter()}>
        {breadcrumb ? (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 text-[15px] text-[var(--text-muted)]"
          >
            {breadcrumb}
          </nav>
        ) : null}
        <h1
          className={cn(
            "tracking-[var(--tk-hero)]",
            size === "xl"
              ? "max-w-[20ch] text-[2.5rem] leading-[1.1] sm:text-6xl sm:leading-[1.06] lg:text-[4.9rem] lg:leading-[1.04]"
              : "max-w-[22ch] text-[2.4rem] leading-[1.1] sm:text-[3.5rem] sm:leading-[1.08] lg:text-[4.25rem] lg:leading-[1.06]",
          )}
        >
          {title}
        </h1>
      </motion.div>

      {description || actions ? (
        <motion.div
          {...enter(0.1)}
          className={cn(
            "mt-12 grid gap-8 md:mt-14",
            actions && "lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16",
          )}
        >
          {description ? (
            <p className="max-w-xl text-lg leading-8 text-[var(--text-muted)]">
              {description}
            </p>
          ) : null}
          {actions ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {actions}
            </div>
          ) : null}
        </motion.div>
      ) : null}
    </div>
  );
}

/** Section heading: title and optional lead paragraph, stacked. */
export function SectionHeading({
  title,
  aside,
  action,
  onInk,
  className,
}: {
  title: ReactNode;
  aside?: ReactNode;
  /** Optional link/button shown on the right, aligned with the title. */
  action?: ReactNode;
  onInk?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
        <h2
          className={cn(
            "max-w-3xl text-[2.1rem] leading-[1.12] md:text-[3.1rem] md:leading-[1.1]",
            onInk && "text-[var(--ink-text)]",
          )}
        >
          {title}
        </h2>
        {action ? <div className="shrink-0 md:pb-2">{action}</div> : null}
      </div>
      {aside ? (
        <p
          className={cn(
            "mt-6 max-w-xl text-[15px] leading-7",
            onInk ? "text-[var(--ink-muted)]" : "text-[var(--text-muted)]",
          )}
        >
          {aside}
        </p>
      ) : null}
    </div>
  );
}
