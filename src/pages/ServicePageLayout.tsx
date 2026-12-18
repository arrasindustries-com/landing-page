import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Accordion } from "@/components/Accordion";
import { buttonVariants } from "@/components/Button/Button";
import { Footer } from "@/components/Footer";
import { SITE_ORIGIN } from "@/config/site";
import { usePageSeo, type PageSeoConfig } from "@/hooks/usePageSeo";
import { FrameCrossfade } from "@/components/Visual/FrameCrossfade";
import { Index, MotionToggle, PageHero, reveal } from "@/components/Ui";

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
  };
  sections: Array<{ heading: string; body: string }>;
  useCases: {
    title: string;
    items: Array<{ title: string; description: string }>;
  };
  process: {
    title: string;
    steps: Array<{ number: string; title: string; desc: string; deliverable: string }>;
  };
  faq: {
    title: string;
    subtitle: string;
    items: Array<{ title: string; content: string }>;
  };
  cta: {
    title: string;
    subtitle: string;
    buttonText: string;
  };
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
            <Link to="/#contatto" className={buttonVariants({ size: "lg" })}>
              {content.cta.buttonText} <ArrowRight className="h-4 w-4" />
            </Link>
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
        <motion.div {...reveal} className="mt-14 border-t border-[var(--border)]">
          <h2 className="py-6 text-2xl leading-tight md:text-[1.75rem]">
            {content.process.title}
          </h2>
          <div className="grid gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
            {content.process.steps.map((step) => (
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
      </section>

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
                        : "text-[15px] leading-7 text-[var(--text-muted)]"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Use cases */}
      <section className="border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-28">
          <motion.div {...reveal}>
            <h2 className="max-w-2xl text-[2.1rem] leading-[1.12] md:text-[3rem] md:leading-[1.1]">
              {isIt ? (
                <>
                  Settori e casi in cui <span className="hl">lo applichiamo.</span>
                </>
              ) : (
                <>
                  Sectors and cases where <span className="hl">we apply it.</span>
                </>
              )}
            </h2>
          </motion.div>
          <div className="mt-14 grid gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-2 xl:grid-cols-3">
            {content.useCases.items.map((item, index) => (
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

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-32">
        <motion.div {...reveal} className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-[2.1rem] leading-[1.12] md:text-[2.8rem] md:leading-[1.1]">{content.faq.title}</h2>
            <p className="mt-5 max-w-sm text-[15px] leading-7 text-[var(--text-muted)]">
              {content.faq.subtitle}
            </p>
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
