import { useEffect, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { ExternalLink } from "@/components/ExternalLink";
import { ProjectImage } from "@/components/ProjectImage";
import { SpecRow } from "@/components/SpecTable";
import { ArrowLink, SECTION, SectionHeading } from "@/components/Ui";
import {
  PUBLICATIONS_HREF,
  type ServiceLabels,
  type ServiceProof,
} from "@/content/servicePage";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Publication } from "@/lib/publications";
import { hostName, workLinks, type WorkLink } from "@/lib/projects";
import { findPapers, findWork, paperUrl, type WorkItem } from "@/lib/serviceProof";
import { ROW_TRACKS, TRACK_CELL } from "./ServiceSections";

/**
 * Underlined text link to another site, with the outward arrow. `subject`
 * is added to the accessible name, so links that print the same word for
 * different projects can be told apart in a screen reader's link list.
 */
function OutLink({
  href,
  subject,
  children,
}: {
  href: string;
  subject: string;
  children: string;
}) {
  return (
    <ExternalLink
      href={href}
      className="ui group inline-flex min-h-11 items-center gap-1.5 text-[var(--text)]"
    >
      <span className="underline decoration-[var(--border)] decoration-1 underline-offset-[6px] transition-colors duration-150 group-hover:decoration-[var(--accent-bright)]">
        {children}
      </span>
      <span className="sr-only">: {subject}</span>
      <ArrowUpRight
        aria-hidden
        className="h-4 w-4 text-[var(--text-soft)] transition-colors duration-150 group-hover:text-[var(--accent)]"
      />
    </ExternalLink>
  );
}

function linkText(link: WorkLink, labels: ServiceLabels): string {
  if (link.kind === "repo") return labels.repository;
  if (link.kind === "demo") return labels.demo;
  return hostName(link.url);
}

/** The page, repository and demo links of one work item, on one wrapping line. */
function WorkLinks({ item, labels }: { item: WorkItem; labels: ServiceLabels }) {
  return (
    <ul className="-my-2.5 flex flex-wrap gap-x-6">
      {workLinks(item)
        .filter((link) => link.kind !== "paper")
        .map((link) => (
          <li key={link.url}>
            <OutLink href={link.url} subject={item.name}>
              {linkText(link, labels)}
            </OutLink>
          </li>
        ))}
    </ul>
  );
}

/**
 * One piece of work shown large: its screenshot in a plain frame, then the
 * text. The section heading already says what kind of work it is.
 */
function FeaturedWork({
  item,
  description,
  links,
}: {
  item: WorkItem;
  description: string;
  links: ReactNode;
}) {
  return (
    <div className="mt-10 grid gap-x-12 gap-y-8 md:mt-12 lg:grid-cols-12 lg:items-start">
      {item.image ? (
        <ProjectImage src={item.image} alt="" className="lg:col-span-7" />
      ) : null}
      <div className="lg:col-span-5">
        <h3>{item.name}</h3>
        <p className="body-sm mt-3 text-[var(--text-muted)]">{description}</p>
        <div className="mt-6">{links}</div>
      </div>
    </div>
  );
}

/** Ruled list of papers, each linking to its published record. */
function PaperList({ papers, labels }: { papers: Publication[]; labels: ServiceLabels }) {
  return (
    <div className={`mt-12 grid gap-x-8 gap-y-4 md:mt-16 ${ROW_TRACKS}`}>
      <h3 className="text-[1.125rem] md:text-[1.1875rem]">{labels.papers}</h3>
      <div className={TRACK_CELL}>
        <ul className="border-t border-[var(--border)]">
          {papers.map((paper) => {
            const url = paperUrl(paper);
            const text = (
              <span>
                <span className="block text-base font-medium leading-snug text-[var(--text)] underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-150 group-hover:decoration-[var(--accent-bright)]">
                  {paper.title}
                </span>
                <span className="label mt-1.5 block font-normal text-[var(--text-muted)]">
                  {paper.venue}
                </span>
              </span>
            );
            return (
              <li key={paper.title} className="border-b border-[var(--border)]">
                {url ? (
                  <ExternalLink
                    href={url}
                    className="group flex items-start justify-between gap-6 py-5"
                  >
                    {text}
                    <ArrowUpRight
                      aria-hidden
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-soft)] transition-colors duration-150 group-hover:text-[var(--accent)]"
                    />
                  </ExternalLink>
                ) : (
                  <div className="py-5">{text}</div>
                )}
              </li>
            );
          })}
        </ul>
        <ArrowLink to={PUBLICATIONS_HREF} className="mt-3">
          {labels.allPapers}
        </ArrowLink>
      </div>
    </div>
  );
}

/**
 * Work and papers that back a service, read from the project and
 * publication lists. Renders nothing when none of the entries asked for
 * exists.
 */
export function ProofBlock({ proof, labels }: { proof: ServiceProof; labels: ServiceLabels }) {
  const { t, language } = useLanguage();
  const work = findWork(proof.work);
  const papers = findPapers(proof.paperDois ?? []);
  const missing = [...work.missing, ...papers.missing].join(", ");

  useEffect(() => {
    if (import.meta.env.DEV && missing) {
      console.error(`ProofBlock: no entry in the data files for: ${missing}`);
    }
  }, [missing]);

  if (work.found.length === 0 && papers.found.length === 0) return null;

  return (
    <section className={`${SECTION} pt-24 md:pt-32`}>
      <SectionHeading title={proof.heading} />
      {proof.featured ? (
        work.found.map((item) => (
          <FeaturedWork
            key={item.name}
            item={item}
            description={item.description[language]}
            links={<WorkLinks item={item} labels={labels} />}
          />
        ))
      ) : (
        <div className="mt-10 border-t border-[var(--border)] md:mt-12">
          {work.found.map((item) => (
            <SpecRow
              key={item.name}
              title={item.name}
              columns={[
                { label: t.projectKinds[item.kind], content: item.description[language] },
                {
                  label: labels.links,
                  content: <WorkLinks item={item} labels={labels} />,
                },
              ]}
            />
          ))}
        </div>
      )}
      {papers.found.length > 0 ? (
        <PaperList papers={papers.found} labels={labels} />
      ) : null}
    </section>
  );
}
