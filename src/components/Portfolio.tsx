import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Website } from "@/lib/projects";
import type { Publication } from "@/lib/publications";

/** Screen-reader note appended to links that open a new tab. */
function NewTabNote() {
  const { language } = useLanguage();
  return (
    <span className="sr-only">
      {language === "it" ? " (si apre in una nuova scheda)" : " (opens in a new tab)"}
    </span>
  );
}

/**
 * Browser-frame card of a website we built, linking to the live site.
 * Used on the portfolio and in the example block of the service pages.
 */
export function WebsiteCard({
  site,
  index = 0,
  headingLevel = "h2",
}: {
  site: Website;
  /** Position in the list, used to stagger the entrance. */
  index?: number;
  /** Heading tag of the site name, to fit the outline of the page. */
  headingLevel?: "h2" | "h3";
}) {
  const { language } = useLanguage();
  const isIt = language === "it";
  const host = new URL(site.url).hostname.replace(/^www\./, "");
  const Heading = headingLevel;

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.08 * index, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col"
    >
      <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface-strong)] transition-colors duration-300 group-hover:border-[var(--border-strong)]">
        <div className="flex h-9 items-center gap-3 border-b border-[var(--border)] px-3">
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          </span>
          <span className="flex-1 truncate text-center text-[13px] text-[var(--text-muted)]">
            {host}
          </span>
          <span className="w-[30px]" aria-hidden />
        </div>
        <div className="aspect-[16/10] overflow-hidden bg-[var(--surface)]">
          <img
            src={site.image}
            alt={isIt ? `Anteprima del sito ${site.name}` : `${site.name} website preview`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </div>

      <div className="mt-5 flex items-baseline justify-between gap-4">
        <Heading className="text-2xl">
          <a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 after:content-['']"
          >
            {site.name}
            <NewTabNote />
          </a>
        </Heading>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text)]">
          {isIt ? "Visitate il sito" : "Visit site"}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
      <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--text-muted)]">
        {isIt ? site.description.it : site.description.en}
      </p>
    </motion.article>
  );
}

/**
 * One publication as a list row: title, authors, venue and DOI. The whole
 * row links to the paper when it has a public page.
 */
export function PublicationRow({
  publication,
  index = 0,
}: {
  publication: Publication;
  /** Position in the list, used to stagger the entrance. */
  index?: number;
}) {
  const inner = (
    <>
      <div>
        <h3 className="font-display text-lg font-medium leading-7 tracking-[var(--tk-title)] text-[var(--text)] transition-colors group-hover:text-[var(--accent)] md:text-xl">
          {publication.title}
        </h3>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          {publication.authors.join(", ")}
        </p>
        <p className="mt-1 text-sm text-[var(--text-soft)]">
          {publication.venue}, {publication.year}
        </p>
        {publication.doi && (
          <p className="mt-2 break-words text-xs text-[var(--text-soft)]">
            DOI: {publication.doi}
          </p>
        )}
      </div>
      {publication.url && (
        <ExternalLink className="mt-1 h-4 w-4 flex-shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--text)]" />
      )}
    </>
  );
  const rowClass =
    "group flex items-start justify-between gap-6 border-b border-[var(--border)] py-6 md:py-7";
  const anim = {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.35, delay: 0.06 * index },
  };

  return publication.url ? (
    <motion.a
      href={publication.url}
      target="_blank"
      rel="noopener noreferrer"
      {...anim}
      className={rowClass}
    >
      {inner}
      <NewTabNote />
    </motion.a>
  ) : (
    <motion.div {...anim} className={rowClass}>
      {inner}
    </motion.div>
  );
}
