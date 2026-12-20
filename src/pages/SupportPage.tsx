import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SupportSection } from "@/components/SupportUs";
import { ArrowLink, PageHero, SECTION, SectionHeading } from "@/components/Ui";
import { supportContent, SUPPORT_DEMO_PROJECT } from "@/content/support";
import { useLanguage } from "@/contexts/LanguageContext";
import { usePageSeo } from "@/hooks/usePageSeo";
import { useFooterCta } from "@/layouts/footerCta";
import { WORK_COUNTS } from "@/lib/counts";
import { projects } from "@/lib/projects";
import { supportSeo } from "@/seo/pages/support";

const TEXT_LINK_CLASS =
  "underline decoration-[var(--border)] decoration-1 underline-offset-[6px] transition-colors duration-150 group-hover:decoration-[var(--accent-bright)]";

/** Public demo named on the page; undefined if the project has none. */
const DEMO_URL = projects.find((project) => project.name === SUPPORT_DEMO_PROJECT)?.demo;

/**
 * Research support page. It says what the donations pay for, who receives
 * them and what they do not buy, and only then shows the donation forms.
 * Donations are kept apart from the studio's client work.
 */
export default function SupportPage() {
  const { t, language } = useLanguage();
  const content = supportContent[language];
  useFooterCta(false);

  usePageSeo(supportSeo);

  return (
    <>
      <section className={`${SECTION} pt-14 md:pt-20`}>
        <PageHero title={content.hero.title} description={t.support.subtitle} />
      </section>

      <section aria-labelledby="support-outputs" className={`${SECTION} pt-14 md:pt-16`}>
        <SectionHeading
          id="support-outputs"
          title={content.outputs.heading}
          action={<ArrowLink to="/portfolio">{content.outputs.link}</ArrowLink>}
        />
        <ul className="mt-10 grid gap-x-12 md:mt-12 md:grid-cols-3">
          {content.outputs.items.map((item) => (
            <li
              key={item.title}
              className="flex flex-col border-t border-[var(--border)] pb-4 pt-5 md:pb-0"
            >
              <h3>
                {item.count ? (
                  <span className="num text-[var(--accent)]">{WORK_COUNTS[item.count]} </span>
                ) : null}
                {item.title}
              </h3>
              <p className="body-sm mt-2 text-[var(--text-muted)]">{item.text}</p>
              {item.to ? (
                <ArrowLink to={item.to} className="mt-2 self-start">
                  {item.linkLabel}
                </ArrowLink>
              ) : DEMO_URL ? (
                <a
                  href={DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui group mt-2 inline-flex min-h-11 items-center gap-2 self-start text-[var(--text)]"
                >
                  <span className={TEXT_LINK_CLASS}>{item.linkLabel}</span>
                  <span className="sr-only"> ({t.common.newTab})</span>
                  <ArrowUpRight aria-hidden className="h-4 w-4" />
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="support-terms" className={`${SECTION} pt-24 md:pt-32`}>
        <SectionHeading id="support-terms" title={content.terms.heading} />
        <dl className="mt-10 border-t border-[var(--border)] md:mt-12">
          {content.terms.rows.map((row) => (
            <TermRow key={row.label} label={row.label}>
              {row.text}
            </TermRow>
          ))}
          <TermRow label={content.terms.contact.label}>
            {content.terms.contact.before}
            <Link to="/contatti" className="group text-[var(--text)]">
              <span className={TEXT_LINK_CLASS}>{content.terms.contact.link}</span>
            </Link>
            {content.terms.contact.after}
          </TermRow>
        </dl>
      </section>

      <SupportSection />
    </>
  );
}

/** One ruled row of the donation terms: a label and its sentence. */
function TermRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-12 gap-y-2 border-b border-[var(--border)] py-6 lg:grid-cols-12">
      <dt className="font-sans text-[1.125rem] font-semibold leading-snug text-[var(--text)] lg:col-span-4">
        {label}
      </dt>
      <dd className="body text-[var(--text-muted)] lg:col-span-8">{children}</dd>
    </div>
  );
}
