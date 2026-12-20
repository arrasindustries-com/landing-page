import { useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/Button/Button";
import { ProofBlock } from "@/components/Service/ProofBlock";
import {
  FactRow,
  FaqSection,
  LongFormSection,
  PeopleSection,
  ProcessSection,
  SectorList,
} from "@/components/Service/ServiceSections";
import { PageHero, SECTION, SectionRule } from "@/components/Ui";
import {
  SERVICES_INDEX_HREF,
  serviceLabels,
  type ServicePage,
} from "@/content/servicePage";
import { useLanguage } from "@/contexts/LanguageContext";
import { usePageSeo } from "@/hooks/usePageSeo";
import { useFooterCta } from "@/layouts/footerCta";
import { serviceSeo } from "@/seo/pages/service";

/**
 * Shared layout of the three service pages: type-only hero with a fact row,
 * two long-form sections, the proof block or the people block when the page
 * has one, the process table, a third long-form section, sector examples and the FAQ. The footer
 * band carries the page's own call to action.
 */
export default function ServicePageLayout({ page }: { page: ServicePage }) {
  const { t, language } = useLanguage();
  const copy = page[language];
  const labels = serviceLabels[language];

  usePageSeo(useMemo(() => serviceSeo(page), [page]));
  useFooterCta({ ...copy.cta, buttonText: t.cta.requestCall });

  return (
    <>
      <section className={`${SECTION} pt-14 md:pt-20`}>
        <PageHero
          breadcrumbLabel={labels.breadcrumb}
          breadcrumb={
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  to={SERVICES_INDEX_HREF}
                  className="inline-flex min-h-11 items-center underline decoration-[var(--border)] decoration-1 underline-offset-[6px] transition-colors duration-150 hover:text-[var(--text)] hover:decoration-[var(--accent-bright)]"
                >
                  {labels.services}
                </Link>
              </li>
              <li aria-hidden className="text-[var(--text-soft)]">
                /
              </li>
              <li aria-current="page" className="text-[var(--text)]">
                {copy.hero.breadcrumb}
              </li>
            </ol>
          }
          title={copy.hero.title}
          description={copy.hero.subtitle}
          actions={
            <Link to="/contatti" className={buttonVariants({ size: "lg" })}>
              {t.cta.requestCall} <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          }
        />
        <SectionRule className="mt-14 md:mt-16" />
        <FactRow label={labels.facts} facts={copy.facts} />
      </section>

      <LongFormSection section={copy.sections.fit} />
      <LongFormSection section={copy.sections.scope} />
      {copy.proof ? <ProofBlock proof={copy.proof} labels={labels} /> : null}
      {copy.people ? <PeopleSection people={copy.people} /> : null}
      <ProcessSection process={copy.process} columns={labels.processColumns} />
      <LongFormSection section={copy.sections.measure} />
      <SectorList useCases={copy.useCases} />
      <FaqSection faq={copy.faq} />
    </>
  );
}
