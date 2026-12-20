import { ContactSection, SUBHEADING_CLASS } from "@/components/ContactSection";
import { PageHero, SectionRule } from "@/components/Ui";
import { useLanguage } from "@/contexts/LanguageContext";
import { usePageSeo } from "@/hooks/usePageSeo";
import { useFooterCta } from "@/layouts/footerCta";
import { contactSeo } from "@/seo/pages/contact";

/** Contact page: what happens after writing, the form and the direct channels. */
export default function ContactPage() {
  const { t } = useLanguage();
  useFooterCta(false);

  usePageSeo(contactSeo);

  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 pt-14 md:px-6 md:pb-32 md:pt-20">
      <PageHero title={t.contact.title} description={t.contact.subtitle} />
      <SectionRule className="mb-10 mt-14 md:mb-12 md:mt-16" />
      <ContactSection
        channelsHeading={t.contact.channels}
        intro={
          <>
            <h2 className={SUBHEADING_CLASS}>{t.contact.nextTitle}</h2>
            <ol className="border-t border-[var(--border)]">
              {t.contact.nextSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[2rem_minmax(0,1fr)] border-b border-[var(--border)] py-4"
                >
                  <span aria-hidden className="num font-semibold text-[var(--accent)]">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-base md:text-base">{step.title}</h3>
                    <p className="body-sm mt-1 text-[var(--text-muted)]">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </>
        }
      />
    </section>
  );
}
