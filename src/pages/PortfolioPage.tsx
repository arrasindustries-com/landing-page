import { useLanguage } from "@/contexts/LanguageContext";
import { usePageSeo } from "@/hooks/usePageSeo";
import { ArrowLink, PageHero, SECTION, SectionHeading } from "@/components/Ui";
import { ClientWork } from "@/components/portfolio/ClientWork";
import { PageIndex } from "@/components/portfolio/PageIndex";
import { PublicationList } from "@/components/portfolio/PublicationList";
import { ResearchRow } from "@/components/portfolio/ResearchRow";
import { PORTFOLIO_SECTIONS, portfolioContent } from "@/content/portfolio";
import { projects, websites, type Project } from "@/lib/projects";
import { publications } from "@/lib/publications";
import { portfolioSeo } from "@/seo/pages/portfolio";

/* Sections are spaced with a margin, so a jump lands on the rule itself. */
const SECTION_GAP = "mt-24 md:mt-32";

/** Ids of the section headings, for aria-labelledby. */
const HEADING_ID = {
  websites: "portfolio-siti",
  research: "portfolio-ricerca",
  publications: "portfolio-pubblicazioni",
} as const;

/** Portfolio: websites, open-source projects and publications on one page. */
export default function PortfolioPage() {
  const { language, t } = useLanguage();
  const content = portfolioContent[language];

  usePageSeo(portfolioSeo);

  const imageAlt = (project: Pick<Project, "name" | "imageFit">) =>
    `${project.imageFit === "contain" ? content.logoAlt : content.screenshotAlt} ${project.name}`;

  return (
    <>
      <section className={`${SECTION} pt-14 md:pt-20`}>
        <PageHero title={content.hero.title} description={content.hero.lead} />
        <div className="mt-12 border-t border-[var(--border)] md:mt-14">
          <PageIndex
            label={content.indexLabel}
            items={[
              { id: PORTFOLIO_SECTIONS.websites, label: content.websites.title },
              { id: PORTFOLIO_SECTIONS.research, label: content.research.title },
              { id: PORTFOLIO_SECTIONS.publications, label: content.publications.title },
            ]}
          />
        </div>
      </section>

      <section
        id={PORTFOLIO_SECTIONS.websites}
        aria-labelledby={HEADING_ID.websites}
        className={`${SECTION} ${SECTION_GAP}`}
      >
        <SectionHeading id={HEADING_ID.websites} title={content.websites.title} />
        <div className="mt-10 space-y-16 md:mt-12">
          {websites.map((site) => (
            <ClientWork
              key={site.url}
              site={site}
              language={language}
              siteLabel={content.websites.siteLabel}
              imageAlt={imageAlt(site)}
            />
          ))}
        </div>
      </section>

      <section
        id={PORTFOLIO_SECTIONS.research}
        aria-labelledby={HEADING_ID.research}
        className={`${SECTION} ${SECTION_GAP}`}
      >
        <SectionHeading
          id={HEADING_ID.research}
          title={content.research.title}
          aside={content.research.aside}
        />
        <ul className="mt-10 border-t border-[var(--border)] md:mt-12">
          {projects.map((project) => (
            <ResearchRow
              key={project.name}
              project={project}
              language={language}
              kindLabel={t.projectKinds[project.kind]}
              linkLabels={content.research.linkLabels}
              imageAlt={imageAlt(project)}
            />
          ))}
        </ul>
      </section>

      <section
        id={PORTFOLIO_SECTIONS.publications}
        aria-labelledby={HEADING_ID.publications}
        className={`${SECTION} ${SECTION_GAP} pb-24 md:pb-32`}
      >
        <SectionHeading id={HEADING_ID.publications} title={content.publications.title} />
        <div className="mt-10 md:mt-12">
          <PublicationList
            publications={publications}
            language={language}
            filterLabel={content.publications.filterLabel}
            allLabel={content.publications.all}
          />
        </div>
        <div className="mt-14 flex flex-col items-start gap-x-8 gap-y-2 sm:flex-row sm:items-center sm:justify-between md:mt-16">
          <p className="body text-[var(--text-muted)]">{content.publications.support}</p>
          <ArrowLink to="/support">{t.nav.support}</ArrowLink>
        </div>
      </section>
    </>
  );
}
