import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Accordion } from "@/components/Accordion";
import { buttonVariants } from "@/components/Button/Button";
import { Footer } from "@/components/Footer";
import { SITE_ORIGIN } from "@/config/site";
import { usePageSeo, type PageSeoConfig } from "@/hooks/usePageSeo";
import { FrameCrossfade } from "@/components/Visual/FrameCrossfade";
import { Index, MotionToggle, PageHero, reveal } from "@/components/Ui";
import { PublicationRow, WebsiteCard } from "@/components/Portfolio";
import type { Project, Website } from "@/lib/projects";
import type { Publication } from "@/lib/publications";
import { scrollToId } from "@/lib/utils";

/** Evidence block of a service page: sites built, papers, public projects. */
export interface ServiceProof {
  /** Anchor id of the block, for links such as "#esempi". */
  id: string;
  title: string;
  intro?: string;
  /** Where the block sits relative to the numbered sections. Default: after. */
  placement?: "beforeSections" | "afterSections";
  websites?: Website[];
  publications?: Publication[];
  projects?: Project[];
  link: { label: string; to: string };
}

export interface ServicePageContent {
  seo: PageSeoConfig;
  hero: {
    icon: React.ReactNode;
    /** Short service name shown in the breadcrumb above the title. */
    breadcrumb: string;
    title: string;
    subtitle: string;
    image: string;
    animationFrames?: string[];
    /**
     * Second button next to the call to action. A `to` starting with "#"
     * scrolls to that id on the same page.
     */
    secondaryAction?: { label: string; to: string };
  };
  sections: Array<{ heading: string; body: string }>;
  useCases?: {
    title: string;
    items: Array<{ title: string; description: string }>;
  };
  proof?: ServiceProof;
  process?: {
    title: string;
    steps: Array<{ number: string; title: string; desc: string; deliverable: string }>;
  };
  faq: {
    title: string;
    items: Array<{ title: string; content: string }>;
  };
  cta: {
    title: string;
    subtitle: string;
    buttonText: string;
  };
}

const proofLabelClass = "text-[13px] font-medium text-[var(--text-muted)]";

/** Left column with title, intro and link; right column with the items. */
function ProofBlock({ proof, isIt }: { proof: ServiceProof; isIt: boolean }) {
  const websites = proof.websites ?? [];
  const publications = proof.publications ?? [];
  const projects = proof.projects ?? [];
  // Sub-headings are needed only when papers and projects share the block.
  const labelled = publications.length > 0 && projects.length > 0;
  const newTab = (
    <span className="sr-only">
      {isIt ? " (si apre in una nuova scheda)" : " (opens in a new tab)"}
    </span>
  );

  return (
    <motion.div
      {...reveal}
      id={proof.id}
      tabIndex={-1}
      className="grid gap-6 border-t outline-none border-[var(--border)] pt-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16"
    >
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="text-[1.9rem] leading-[1.08] md:text-[2.4rem]">{proof.title}</h2>
        {proof.intro ? (
          <p className="mt-5 max-w-md text-[15px] leading-7 text-[var(--text)]">
            {proof.intro}
          </p>
        ) : null}
        <Link
          to={proof.link.to}
          className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--text)]"
        >
          <span className="border-b border-[var(--border-strong)] pb-0.5 transition-colors group-hover:border-[var(--accent-bright)]">
            {proof.link.label}
          </span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="min-w-0 space-y-12">
        {websites.length > 0 ? (
          <div className="grid gap-y-14">
            {websites.map((site, index) => (
              <WebsiteCard key={site.url} site={site} index={index} headingLevel="h3" />
            ))}
          </div>
        ) : null}

        {publications.length > 0 ? (
          <div>
            {labelled ? (
              <div className={`${proofLabelClass} pb-4`}>
                {isIt ? "Pubblicazioni" : "Publications"}
              </div>
            ) : null}
            <div className="border-t border-[var(--border)]">
              {publications.map((publication, index) => (
                <PublicationRow
                  key={publication.title}
                  publication={publication}
                  index={index}
                />
              ))}
            </div>
          </div>
        ) : null}

        {projects.length > 0 ? (
          <div>
            {labelled ? (
              <div className={`${proofLabelClass} pb-4`}>
                {isIt ? "Progetti" : "Projects"}
              </div>
            ) : null}
            <ul className="border-t border-[var(--border)]">
              {projects.map((project) => (
                <li
                  key={project.name}
                  className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-[var(--border)] py-5"
                >
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-lg font-medium leading-7 tracking-[var(--tk-title)] text-[var(--text)] transition-colors hover:text-[var(--accent)] md:text-xl"
                  >
                    {project.name}
                    {newTab}
                  </a>
                  {project.repo ? (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[var(--border)] px-3 py-2 text-[13px] font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--text)] hover:text-[var(--text)]"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                      <span className="sr-only">: {project.name}</span>
                      {newTab}
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}

export default function ServicePageLayout({
  content,
}: {
  content: ServicePageContent;
}) {
  const { language } = useLanguage();
  const siteOrigin = SITE_ORIGIN;
  const canonicalUrl = `${siteOrigin}${content.seo.path}`;

  const seoWithFaq: PageSeoConfig = {
    ...content.seo,
    jsonLd: [
      ...content.seo.jsonLd,
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: content.faq.items.map((item) => ({
          "@type": "Question",
          name: item.title,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.content,
          },
        })),
      },
    ],
  };

  usePageSeo(seoWithFaq);

  const isIt = language === "it";
  const [motionPaused, setMotionPaused] = useState(false);
  const heroFrames = content.hero.animationFrames?.length
    ? content.hero.animationFrames
    : [content.hero.image];
  const { secondaryAction } = content.hero;
  const { proof, process, useCases } = content;
  const proofBefore = proof?.placement === "beforeSections";

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-14 md:px-6 md:pt-20">
        <PageHero
          breadcrumb={
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  to="/#servizi"
                  className="underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--text)] hover:decoration-[var(--accent)]"
                >
                  {isIt ? "Servizi" : "Services"}
                </Link>
              </li>
              <li aria-hidden className="text-[var(--text-soft)]">/</li>
              <li aria-current="page" className="text-[var(--text)]">
                {content.hero.breadcrumb}
              </li>
            </ol>
          }
          title={content.hero.title}
          description={content.hero.subtitle}
          actions={
            <>
              <Link to="/#contatto" className={buttonVariants({ size: "lg" })}>
                {content.cta.buttonText} <ArrowRight className="h-4 w-4" />
              </Link>
              {secondaryAction ? (
                <Link
                  to={secondaryAction.to}
                  onClick={(event) => {
                    if (!secondaryAction.to.startsWith("#")) return;
                    event.preventDefault();
                    const targetId = secondaryAction.to.slice(1);
                    scrollToId(targetId);
                    // Keyboard focus follows the scroll, so the next Tab
                    // continues from the block and not from the hero.
                    document
                      .getElementById(targetId)
                      ?.focus({ preventScroll: true });
                  }}
                  // A long label wraps on phones instead of widening the page.
                  className={buttonVariants({
                    variant: "outline",
                    size: "lg",
                    className:
                      "max-sm:h-auto max-sm:min-h-14 max-sm:whitespace-normal max-sm:px-5 max-sm:py-3 max-sm:text-center",
                  })}
                >
                  {secondaryAction.label}
                </Link>
              ) : null}
            </>
          }
        />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-16 md:mt-20"
        >
          <div className="relative aspect-[4/3] overflow-hidden border border-[var(--border)] bg-[var(--ink)] shadow-[var(--shadow-lg)] sm:aspect-[16/9] lg:aspect-[21/8]">
            <FrameCrossfade
              frames={heroFrames}
              alt={content.hero.title}
              className="h-full w-full"
              paused={motionPaused}
            />
            {heroFrames.length > 1 ? (
              <MotionToggle
                paused={motionPaused}
                onToggle={() => setMotionPaused((value) => !value)}
                pauseLabel={isIt ? "Metti in pausa le animazioni" : "Pause animations"}
                playLabel={isIt ? "Riprendi le animazioni" : "Resume animations"}
                className="absolute right-3 top-3 z-20"
              />
            ) : null}
          </div>
        </motion.div>

        {/* Process strip */}
        {process ? (
          <motion.div {...reveal} className="mt-14 border-t border-[var(--border)]">
            <h2 className="py-6 text-2xl leading-tight md:text-[1.75rem]">
              {process.title}
            </h2>
            <div className="grid gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
              {process.steps.map((step) => (
                <div key={step.number} className="card-hover flex flex-col bg-[var(--surface)] p-6 md:p-7">
                  <div className="num text-lg font-semibold leading-none text-[var(--accent)]">
                    {Number(step.number)}
                  </div>
                  <div className="mt-8 font-display text-xl font-semibold tracking-[var(--tk-display)]">
                    {step.title}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{step.desc}</p>
                  <div className="mt-auto pt-7">
                    <div className="border-t border-[var(--border)] pt-4">
                      <div className="text-[13px] font-medium text-[var(--text-muted)]">
                        {isIt ? "Cosa ricevete" : "What you get"}
                      </div>
                      <div className="mt-1.5 text-sm text-[var(--text)]">{step.deliverable}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : null}
      </section>

      {proof && proofBefore ? (
        <section className="mx-auto max-w-7xl px-4 pt-24 md:px-6 md:pt-32">
          <ProofBlock proof={proof} isIt={isIt} />
        </section>
      ) : null}

      {/* Long-form sections */}
      <section className="mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-32">
        <div className="space-y-20 md:space-y-24">
          {content.sections.map((section, index) => (
            <motion.article
              key={section.heading}
              {...reveal}
              className="grid gap-6 border-t border-[var(--border)] pt-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16"
            >
              <div>
                <Index n={index + 1} />
                <h2 className="mt-6 text-[1.9rem] leading-[1.08] md:text-[2.4rem]">
                  {section.heading}
                </h2>
              </div>
              <div className="space-y-5">
                {section.body.split("\n\n").map((paragraph, pIndex) => (
                  <p
                    key={paragraph}
                    className={
                      pIndex === 0
                        ? "text-lg leading-8 text-[var(--text)]"
                        : "text-[15px] leading-7 text-[var(--text)]"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.article>
          ))}
          {proof && !proofBefore ? <ProofBlock proof={proof} isIt={isIt} /> : null}
        </div>
      </section>

      {/* Use cases */}
      {useCases ? (
        <section className="border-y border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-28">
            <motion.div {...reveal}>
              <h2 className="max-w-2xl text-[2.1rem] leading-[1.12] md:text-[3rem] md:leading-[1.1]">
                {isIt ? (
                  <>
                    Esempi di settori e <span className="hl">casi d'uso.</span>
                  </>
                ) : (
                  <>
                    Example sectors and <span className="hl">use cases.</span>
                  </>
                )}
              </h2>
            </motion.div>
            <div className="mt-14 grid gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-2 xl:grid-cols-3">
              {useCases.items.map((item, index) => (
                <motion.div
                  key={item.title}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: (index % 3) * 0.06 }}
                  className="card-hover bg-[var(--page-bg)] p-7 md:p-8"
                >
                  <span className="block h-px w-8 bg-[var(--accent-bright)]" aria-hidden />
                  <h3 className="mt-6 text-[1.4rem] leading-tight">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* FAQ. Without the use-case band above it, the sections' bottom
          padding already separates the two blocks. */}
      <section
        className={`mx-auto max-w-7xl px-4 pb-24 md:px-6 md:pb-32 ${useCases ? "pt-24 md:pt-32" : ""}`}
      >
        <motion.div {...reveal} className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-[2.1rem] leading-[1.12] md:text-[2.8rem] md:leading-[1.1]">{content.faq.title}</h2>
          </div>
          <Accordion items={content.faq.items} />
        </motion.div>
      </section>

      <Footer
        cta={{
          title: content.cta.title,
          subtitle: content.cta.subtitle,
          buttonText: content.cta.buttonText,
        }}
      />
    </>
  );
}
