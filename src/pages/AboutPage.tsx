import { useLanguage } from "@/contexts/LanguageContext";
import { usePageSeo } from "@/hooks/usePageSeo";
import { EvidenceList } from "@/components/EvidenceList";
import { TeamCard } from "@/components/TeamCard";
import { PageHero, SECTION, SectionRule } from "@/components/Ui";
import { aboutContent } from "@/content/about";
import { WORK_COUNTS } from "@/lib/counts";
import { team } from "@/lib/team";
import { aboutSeo } from "@/seo/pages/about";

const PRINCIPLES_TITLE_ID = "about-principi";

/** About: the three people of the studio and the principles they work by. */
export default function AboutPage() {
  const { language } = useLanguage();
  const content = aboutContent[language];

  usePageSeo(aboutSeo);

  return (
    <>
      <section className={`${SECTION} pt-14 md:pt-20`}>
        <PageHero title={content.hero.title} description={content.hero.lead} />
      </section>

      <section aria-label={content.teamLabel} className={`${SECTION} mt-14 md:mt-16`}>
        <SectionRule />
        <div className="grid gap-x-12 gap-y-12 pt-8 md:pt-10 lg:grid-cols-3">
          {team.map((person) => (
            <TeamCard
              key={person.id}
              person={person}
              language={language}
              portraitAlt={`${content.portraitAlt} ${person.name}`}
            />
          ))}
        </div>
      </section>

      <section
        aria-labelledby={PRINCIPLES_TITLE_ID}
        className={`${SECTION} mt-24 pb-24 md:mt-32 md:pb-32`}
      >
        <SectionRule />
        <div className="grid gap-x-20 gap-y-12 pt-8 md:pt-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <h2 id={PRINCIPLES_TITLE_ID} className="max-w-[18ch]">
              {content.principles.heading}
            </h2>
            {/* The caption keeps the figures from reading as principles. */}
            <div className="label mt-10 pb-2 text-[var(--text-soft)]">{content.evidence.label}</div>
            <EvidenceList
              label={content.evidence.label}
              className="border-t border-[var(--border)] md:grid-cols-1"
              items={content.evidence.items.map((item) => ({
                figure: String(WORK_COUNTS[item.count]),
                text: item.text,
                to: item.to,
                proof: item.proof,
              }))}
            />
          </div>

          <ul className="border-t border-[var(--border)]">
            {content.principles.items.map((item) => (
              <li key={item.title} className="border-b border-[var(--border)] py-8 md:py-10">
                <h3>{item.title}</h3>
                <p className="body mt-3 text-[var(--text-muted)]">{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
