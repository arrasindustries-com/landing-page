import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button, buttonVariants } from "@/components/Button/Button";
import { ContactSection } from "@/components/ContactSection";
import { EvidenceList } from "@/components/EvidenceList";
import { ProjectImage } from "@/components/ProjectImage";
import { SPEC_PHASE_COLUMN_CLASS, SpecPhase, SpecRow, SpecTable } from "@/components/SpecTable";
import { TeamRows } from "@/components/TeamRows";
import { ArrowLink, PageHero, SECTION, SectionHeading, SectionRule } from "@/components/Ui";
import { homeContent, type HomeContent } from "@/content/home";
import { useLanguage } from "@/contexts/LanguageContext";
import { usePageSeo } from "@/hooks/usePageSeo";
import { useFooterCta } from "@/layouts/footerCta";
import { WORK_COUNTS } from "@/lib/counts";
import { scrollToId } from "@/lib/scroll";
import { findWork } from "@/lib/serviceProof";
import { homeSeo } from "@/seo/pages/home";
import type { Language, Translations } from "@/lib/translations";

const CONTACT_ID = "contatto";
const CONTACT_TITLE_ID = "contatto-titolo";

function ServicesSection({ content }: { content: HomeContent["services"] }) {
  return (
    <section id="servizi" className={`${SECTION} pt-24 md:pt-32`}>
      <SectionHeading title={content.heading} />
      <div className="mt-10 border-t border-[var(--border)] md:mt-12">
        {content.items.map((service) => (
          <SpecRow
            key={service.href}
            to={service.href}
            title={service.title}
            columns={[
              { label: content.typicalCase, content: service.subtitle },
              {
                label: content.includes,
                // Repeated on each service page: left out where the row is stacked.
                hideOnMobile: true,
                content: (
                  <ul className="space-y-2 leading-6">
                    {service.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span
                          aria-hidden
                          className="mt-[0.7em] h-1 w-1 shrink-0 bg-[var(--text-soft)]"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                ),
              },
            ]}
          />
        ))}
      </div>
    </section>
  );
}

function WorkSection({
  content,
  language,
  t,
}: {
  content: HomeContent["work"];
  language: Language;
  t: Translations;
}) {
  return (
    <section className={`${SECTION} pt-24 md:pt-32`}>
      <SectionHeading
        title={content.heading}
        aside={content.aside}
        action={<ArrowLink to="/portfolio">{content.link}</ArrowLink>}
      />
      <div className="mt-10 grid gap-x-6 gap-y-12 md:mt-12 md:grid-cols-3">
        {findWork(content.featured).found.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col"
          >
            {item.image ? (
              <ProjectImage
                src={item.image}
                alt=""
                fit={"imageFit" in item ? item.imageFit : undefined}
              />
            ) : null}
            <div className="label mt-5 text-[var(--text-soft)]">{t.projectKinds[item.kind]}</div>
            <h3 className="mt-1 flex items-center gap-2">
              <span className="underline decoration-transparent decoration-1 underline-offset-[6px] transition-colors duration-150 group-hover:decoration-[var(--accent-bright)]">
                {item.name}
              </span>
              <ArrowUpRight aria-hidden className="h-4 w-4 text-[var(--text-soft)]" />
            </h3>
            <p className="body-sm mt-2 text-[var(--text-muted)]">
              {item.description[language]}
            </p>
            <span className="sr-only"> ({t.common.newTab})</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function WhyUsSection({ content }: { content: HomeContent["whyUs"] }) {
  return (
    <section className={`${SECTION} pt-24 md:pt-32`}>
      <SectionRule />
      <div className="grid gap-x-20 gap-y-12 pt-8 md:pt-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <h2 className="max-w-[18ch]">{content.heading}</h2>
          <p className="body mt-5 text-[var(--text-muted)]">{content.line}</p>
          <TeamRows linkLabel={content.teamLink} className="mt-8" />
        </div>

        <div className="border-t border-[var(--border)] lg:border-t-0">
          {content.reasons.map((reason) => (
            <div
              key={reason.title}
              className="border-b border-[var(--border)] py-8 md:py-9 lg:first:pt-0"
            >
              <h3>{reason.title}</h3>
              <p className="body mt-3 text-[var(--text-muted)]">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MethodSection({ content }: { content: HomeContent["method"] }) {
  return (
    <section className="on-ink mt-24 py-20 md:mt-32 md:py-28">
      <div className={SECTION}>
        <SectionHeading title={content.heading} aside={content.aside} />
        <SpecTable
          className="mt-10 md:mt-12"
          caption={content.heading}
          columns={[
            { header: content.columns.phase, className: SPEC_PHASE_COLUMN_CLASS },
            { header: content.columns.work },
            { header: content.columns.deliverable, className: "md:w-[26%]" },
          ]}
          rows={content.steps.map((step, index) => ({
            id: step.title,
            cells: [
              <SpecPhase number={index + 1} name={step.title} />,
              <span className="body-sm block text-[var(--text-muted)]">{step.desc}</span>,
              <span className="ui block text-[var(--text)]">{step.deliverable}</span>,
            ],
          }))}
        />
      </div>
    </section>
  );
}

/** Home page: typographic hero with evidence, services, work, team, method, contact. */
export default function HomePage() {
  const { t, language } = useLanguage();
  const content = homeContent[language];
  useFooterCta(false);

  usePageSeo(homeSeo);

  return (
    <>
      <section className={`${SECTION} pt-14 md:pt-20`}>
        <PageHero
          home
          title={content.hero.title}
          description={content.hero.lead}
          actions={
            <>
              <Button size="lg" onClick={() => scrollToId(CONTACT_ID)}>
                {t.cta.requestCall} <ArrowRight aria-hidden className="h-4 w-4" />
              </Button>
              <Link to="/portfolio" className={buttonVariants({ variant: "outline", size: "lg" })}>
                {content.hero.secondary}
              </Link>
            </>
          }
        />
        <SectionRule className="mt-14 md:mt-16" />
        <EvidenceList
          label={content.evidence.label}
          items={content.evidence.items.map((item) => ({
            figure: item.count ? String(WORK_COUNTS[item.count]) : item.figure,
            text: item.text,
            to: item.to,
            proof: item.proof,
          }))}
        />
      </section>

      <ServicesSection content={content.services} />
      <WorkSection content={content.work} language={language} t={t} />
      <WhyUsSection content={content.whyUs} />
      <MethodSection content={content.method} />

      <section
        id={CONTACT_ID}
        aria-labelledby={CONTACT_TITLE_ID}
        className="bg-[var(--surface)] py-20 md:py-28"
      >
        <div className={SECTION}>
          <SectionRule className="mb-8 md:mb-10" />
          <ContactSection
            intro={
              <>
                <h2 id={CONTACT_TITLE_ID} className="max-w-[16ch]">
                  {t.contact.title}
                </h2>
                <p className="body mt-5 text-[var(--text-muted)]">{t.contact.subtitle}</p>
              </>
            }
          />
        </div>
      </section>
    </>
  );
}
