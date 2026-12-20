import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Button, buttonVariants } from "@/components/Button/Button";
import { Footer } from "@/components/Footer";
import { InputLike } from "@/components/Input/InputLike";
import { ResearchCounters } from "@/components/ResearchCounters";
import { Index, Marquee, MotionToggle, PageHero, SectionHeading, reveal } from "@/components/Ui";
import { FrameCrossfade } from "@/components/Visual/FrameCrossfade";
import { useLanguage } from "@/contexts/LanguageContext";
import { SITE, SITE_ORIGIN } from "@/config/site";
import { usePageSeo } from "@/hooks/usePageSeo";
import { projects } from "@/lib/projects";
import { openWhatsApp, scrollToId } from "@/lib/utils";
import type { ContactRequest } from "@/types/types";

const HOME_FRAMES = [
  "/assets/home/Home_1.webp",
  "/assets/home/Home_2.webp",
  "/assets/home/Home_3.webp",
  "/assets/home/Home_4.webp",
  "/assets/home/Home_5.webp",
  "/assets/home/Home_6.webp",
];

export default function HomePage() {
  const { t, language } = useLanguage();
  const [motionPaused, setMotionPaused] = useState(false);
  const [contactForm, setContactForm] = useState<ContactRequest>({
    name: "",
    activity: "",
    contact: "",
    objective: "",
  });

  const [objectiveMissing, setObjectiveMissing] = useState(false);

  const setContactField = (
    field: "name" | "activity" | "contact" | "objective",
    value: string,
  ) => {
    setContactForm((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (field === "objective") setObjectiveMissing(false);
  };

  // WhatsApp opens only when the request says what is needed; otherwise the
  // message field is marked and receives focus.
  const submitContactForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (contactForm.objective.trim().length === 0) {
      setObjectiveMissing(true);
      const field = event.currentTarget.elements.namedItem("objective");
      if (field instanceof HTMLElement) field.focus();
      return;
    }
    openWhatsApp(contactForm, language);
  };

  const siteOrigin = SITE_ORIGIN;
  const canonicalUrl = `${siteOrigin}/`;
  const isItalian = language === "it";

  usePageSeo({
    titleIt: "Arras Industries | Software gestionali, siti web e web3",
    titleEn: "Arras Industries | Management Software, Websites, Web3",
    descriptionIt:
      "Arras Industries è uno studio di ingegneria software che sviluppa gestionali su misura, siti web e integrazioni blockchain per PMI, e segue ogni progetto dall'analisi all'assistenza dopo il rilascio.",
    descriptionEn:
      "Arras Industries is a software engineering studio that builds custom management software, websites and blockchain integrations for SMEs, from analysis to support after release.",
    keywordsIt: [
      "software gestionale su misura",
      "sviluppo software per PMI",
      "sviluppo siti web aziendali",
      "seo tecnica siti web",
      "automazione processi aziendali",
      "integrazioni blockchain e web3",
      "sviluppo applicazioni web business",
      "consulenza software Italia",
    ],
    keywordsEn: [
      "custom management software",
      "SMB software development",
      "business website development",
      "technical SEO services",
      "business process automation software",
      "blockchain and web3 integration",
      "custom web application development",
      "IT consulting for SMBs",
    ],
    path: "/",
    jsonLd: [
      {
        "@type": "ProfessionalService",
        "@id": `${canonicalUrl}#service`,
        name: "Arras Industries",
        url: canonicalUrl,
        serviceType: isItalian
          ? [
              "Sviluppo software gestionale",
              "Sviluppo siti web",
              "Integrazioni web3",
              "Formazione aziendale su blockchain e intelligenza artificiale",
            ]
          : [
              "Management software development",
              "Website development",
              "Web3 integrations",
              "Blockchain and AI training for companies",
            ],
        areaServed: "IT",
      },
    ],
  });

  const teamPhotos = [
    { src: "/images/team/silvio-192.webp", name: "Silvio Meneguzzo", pos: "center 22%" },
    { src: "/images/team/alessandro-192.webp", name: "Alessandro Mozzato", pos: "center 18%" },
    { src: "/images/team/ste-192.webp", name: "Stefano Leto", pos: "center 18%" },
  ];

  const hero = isItalian
    ? {
        titleA: "Gestionali, siti web e blockchain per la ",
        titleAccent: "vostra azienda.",
        primary: "Prenotate una call gratuita",
        secondary: "Guardate i progetti",
      }
    : {
        titleA: "Management software, websites and blockchain for ",
        titleAccent: "your business.",
        primary: "Book a free call",
        secondary: "See our work",
      };

  const capabilities = isItalian
    ? [
        "Gestionali su misura",
        "Siti web e SEO tecnica",
        "Integrazioni API",
        "Dashboard e reportistica",
        "Smart contract",
        "Notarizzazione di documenti",
        "Sicurezza applicativa",
        "Automazione dei processi",
        "Formazione su blockchain e AI",
      ]
    : [
        "Custom management software",
        "Websites & technical SEO",
        "API integrations",
        "Dashboards & reporting",
        "Smart contracts",
        "Document notarisation",
        "Application security",
        "Process automation",
        "Blockchain and AI training",
      ];

  // Same order as t.services.services.
  const offerLinks = ["/gestionali", "/siti-web", "/web3", "/formazione"];
  const offers = t.services.services.map((offer, index) => ({
    ...offer,
    href: offerLinks[index],
  }));

  const reasons = isItalian
    ? [
        {
          title: "Nessun intermediario",
          desc: "Non ci sono account manager: chi raccoglie le vostre richieste è la stessa persona che progetta e scrive il software.",
        },
        {
          title: "Studi e ricerca",
          desc: "Il nostro tech lead ha un dottorato su blockchain e DLT, e le nostre pubblicazioni scientifiche sono elencate nel portfolio.",
        },
        {
          title: "Sicurezza fin dall'inizio",
          desc: "Due di noi hanno una laurea magistrale in cybersecurity e definiscono i requisiti di sicurezza già in fase di analisi.",
        },
      ]
    : [
        {
          title: "No middlemen",
          desc: "There are no account managers: the person who takes your requests is the one who designs and writes the software.",
        },
        {
          title: "Academic background and research",
          desc: "Our tech lead holds a PhD in blockchain and DLT, and our scientific publications are listed in the portfolio.",
        },
        {
          title: "Security from day one",
          desc: "Two of us hold a master's degree in cybersecurity and define the security requirements during analysis.",
        },
      ];

  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="relative mx-auto max-w-7xl px-4 pb-24 pt-14 md:px-6 md:pb-32 md:pt-24">
        <PageHero
          size="xl"
          title={
            <>
              {hero.titleA}
              <span className="hl">{hero.titleAccent}</span>
            </>
          }
          actions={
            <>
              <Button size="lg" onClick={() => scrollToId("contatto")}>
                {hero.primary} <ArrowRight className="h-4 w-4" />
              </Button>
              <Link to="/portfolio" className={buttonVariants({ variant: "outline", size: "lg" })}>
                {hero.secondary}
              </Link>
            </>
          }
        />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10 sm:mt-16 md:mt-20"
        >
          <div className="relative aspect-[4/3] overflow-hidden border border-[var(--border)] bg-[var(--ink)] shadow-[var(--shadow-lg)] sm:aspect-[16/9] lg:aspect-[21/9]">
            <FrameCrossfade
              frames={HOME_FRAMES}
              alt={isItalian ? "Rappresentazione di sistemi software collegati" : "Illustration of connected software systems"}
              className="h-full w-full"
              objectPosition="center 35%"
              paused={motionPaused}
            />
            <MotionToggle
              paused={motionPaused}
              onToggle={() => setMotionPaused((value) => !value)}
              pauseLabel={isItalian ? "Metti in pausa le animazioni" : "Pause animations"}
              playLabel={isItalian ? "Riprendi le animazioni" : "Resume animations"}
              className="absolute right-3 top-3 z-20"
            />
            {/* Capabilities band over the bottom edge of the photo.
                #E2E8F0 on rgba(26,32,44,0.82): at least 6.9:1 even over white. */}
            <div className="absolute inset-x-0 bottom-0 z-10 border-t border-[rgba(226,232,240,0.14)] bg-[rgba(26,32,44,0.82)] py-3 backdrop-blur-sm md:py-4">
              <Marquee paused={motionPaused}>
                {capabilities.map((item) => (
                  <span
                    key={item}
                    className="mx-6 inline-flex items-center gap-6 whitespace-nowrap text-[15px] font-medium text-[#e2e8f0] md:mx-8 md:gap-8 md:text-base"
                  >
                    {item}
                    <span className="h-1.5 w-1.5 rounded-full bg-[#d69e2e]" aria-hidden />
                  </span>
                ))}
              </Marquee>
            </div>
          </div>
        </motion.div>

        {/* The four offers, each linking to its service page. The anchor sits
            on a static element so scrolling to it is not offset by the
            entrance animation. */}
        <div id="servizi" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 grid gap-px border border-[var(--border)] bg-[var(--border)] sm:mt-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-4"
        >
          {offers.map((offer) => (
            <Link
              key={offer.href}
              to={offer.href}
              className="card-hover group flex flex-col bg-[var(--surface)] p-6 md:p-7"
            >
              <span className="flex items-center justify-between gap-4 text-sm font-medium text-[var(--text)]">
                {offer.label}
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
              <h2 className="mt-4 font-display text-xl font-semibold tracking-[var(--tk-display)]">
                {offer.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[var(--text)]">{offer.line}</p>
            </Link>
          ))}
        </motion.div>
      </section>

      {/* ───────────────────────── Method (dark) ───────────────────────── */}
      <section className="on-ink relative overflow-hidden bg-[var(--ink)] py-24 text-[var(--ink-text)] md:py-32">
        <div className="relative mx-auto max-w-7xl px-4 md:px-6">
          <motion.div {...reveal}>
            <SectionHeading
              onInk
              title={
                isItalian ? (
                  <>
                    Come si svolge un progetto, <span className="hl-ink">dall'analisi all'assistenza.</span>
                  </>
                ) : (
                  <>
                    How a project runs, <span className="hl-ink">from analysis to support.</span>
                  </>
                )
              }
            />
          </motion.div>

          <div className="mt-16 grid gap-px overflow-hidden border border-[var(--ink-2)] bg-[var(--ink-2)] md:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map((step, index) => (
              <motion.div
                key={step.number}
                {...reveal}
                transition={{ ...reveal.transition, delay: index * 0.08 }}
                className="flex flex-col bg-[var(--ink)] p-7 md:p-8"
              >
                <span className="num text-lg font-semibold leading-none text-[var(--ink-accent)]">
                  {Number(step.number)}
                </span>
                <h3 className="mt-10 text-2xl text-[var(--ink-text)]">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--ink-muted)]">{step.desc}</p>
                <div className="mt-auto pt-8">
                  <div className="border-t border-[var(--ink-border)] pt-4">
                    <div className="text-[13px] font-medium text-[var(--ink-muted)]">
                      {isItalian ? "Cosa ricevete" : "What you get"}
                    </div>
                    <div className="mt-1.5 text-sm text-[var(--ink-text)]">{step.deliverable}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Work ───────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-32">
        <motion.div {...reveal}>
          <SectionHeading
            title={
              isItalian ? (
                <>
                  Progetti <span className="hl">recenti.</span>
                </>
              ) : (
                <>
                  <span className="hl">Recent</span> projects.
                </>
              )
            }
            action={
              <Link
                to="/portfolio"
                className="group inline-flex items-center gap-2 font-medium text-[var(--text)]"
              >
                <span className="border-b border-[var(--border-strong)] pb-0.5 transition-colors group-hover:border-[var(--accent-bright)]">
                  {isItalian ? "Portfolio e pubblicazioni" : "Portfolio and publications"}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            }
          />
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <motion.a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              {...reveal}
              transition={{ ...reveal.transition, delay: index * 0.08 }}
              className="group flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden border border-[var(--border)] bg-white transition-colors duration-300 group-hover:border-[var(--border-strong)]">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : null}
                <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center bg-[var(--surface-strong)] text-[var(--text)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="text-xl">{project.name}</h3>
              </div>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-[var(--text-muted)]">
                {isItalian ? project.description.it : project.description.en}
              </p>
              <span className="sr-only">{isItalian ? " (si apre in una nuova scheda)" : " (opens in a new tab)"}</span>
            </motion.a>
          ))}
        </div>
      </section>

      {/* ───────────────────────── Team ───────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 pb-24 md:px-6 md:pb-32">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <motion.div {...reveal} className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-[2.1rem] leading-[1.12] md:text-[3.1rem] md:leading-[1.1]">
              {isItalian ? (
                <>
                  Parlate direttamente con <span className="hl">chi scrive</span> il codice.
                </>
              ) : (
                <>
                  You talk directly to <span className="hl">the people</span> who write the code.
                </>
              )}
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-7 text-[var(--text)]">
              {isItalian
                ? "Siamo tre ingegneri e seguiamo pochi progetti alla volta."
                : "We are three engineers and take on a few projects at a time."}
            </p>
            <div className="mt-8 flex items-center gap-5">
              <div className="flex -space-x-3">
                {teamPhotos.map((person) => (
                  <img
                    key={person.name}
                    src={person.src}
                    alt={person.name}
                    title={person.name}
                    loading="lazy"
                    className="h-12 w-12 rounded-full border-2 border-[var(--page-bg)] object-cover"
                    style={{ objectPosition: person.pos }}
                  />
                ))}
              </div>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--text)]"
              >
                <span className="border-b border-[var(--border-strong)] pb-0.5 transition-colors group-hover:border-[var(--accent-bright)]">
                  {isItalian ? "Le persone con cui lavorerete" : "The people you will work with"}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            <ResearchCounters className="mt-10" />
          </motion.div>

          <div className="border-t border-[var(--border)]">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                {...reveal}
                className="grid gap-5 border-b border-[var(--border)] py-9 md:grid-cols-[64px_1fr] md:py-11"
              >
                <Index n={index + 1} className="mt-2" />
                <div>
                  <h3 className="text-2xl md:text-[1.75rem]">{reason.title}</h3>
                  <p className="mt-3 max-w-lg text-[15px] leading-7 text-[var(--text)]">
                    {reason.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Contact ───────────────────────── */}
      <section id="contatto" className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 md:px-6 md:py-32 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <motion.div {...reveal} className="flex min-w-0 flex-col">
            <h2 className="text-[2.1rem] leading-[1.12] md:text-[3.1rem] md:leading-[1.1]">
              {t.contact.title}
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-7 text-[var(--text)]">
              {t.contact.subtitle}
            </p>

            <div className="mt-10 border-t border-[var(--border)]">
              <a
                href={`mailto:${t.footer.email}`}
                className="group flex items-center justify-between gap-4 border-b border-[var(--border)] py-5"
              >
                <span>
                  <span className="block text-[13px] font-medium text-[var(--text-muted)]">
                    Email
                  </span>
                  <span className="mt-1 block break-all text-[15px] text-[var(--text)]">
                    {t.footer.email}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-soft)] transition-colors group-hover:text-[var(--accent)]" />
              </a>
              <a
                href={`tel:${SITE.phoneE164}`}
                className="group flex items-center justify-between gap-4 border-b border-[var(--border)] py-5"
              >
                <span>
                  <span className="block text-[13px] font-medium text-[var(--text-muted)]">
                    {isItalian ? "Telefono" : "Phone"}
                  </span>
                  <span className="mt-1 block text-[15px] text-[var(--text)]">{t.footer.phone}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-soft)] transition-colors group-hover:text-[var(--accent)]" />
              </a>
              <button
                type="button"
                onClick={() => openWhatsApp(undefined, language)}
                className="group flex w-full items-center justify-between gap-4 border-b border-[var(--border)] py-5 text-left"
              >
                <span>
                  <span className="block text-[13px] font-medium text-[var(--text-muted)]">
                    WhatsApp
                  </span>
                  <span className="mt-1 block text-[15px] text-[var(--text)]">
                    {isItalian ? "Scriveteci direttamente" : "Message us directly"}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-soft)] transition-colors group-hover:text-[var(--accent)]" />
              </button>
            </div>
          </motion.div>

          <motion.div
            {...reveal}
            className="min-w-0 border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-[var(--shadow)] md:p-9"
          >
            {/* Enter in a single-line field does not send the request, as
                before: only the button does. */}
            <form
              noValidate
              onSubmit={submitContactForm}
              onKeyDown={(event) => {
                if (event.key === "Enter" && event.target instanceof HTMLInputElement) {
                  event.preventDefault();
                }
              }}
            >
              <div className="grid gap-5 md:grid-cols-2">
                <InputLike
                  label={t.contact.formLabels.name}
                  name="name"
                  autoComplete="name"
                  placeholder={t.contact.formPlaceholders.name}
                  value={contactForm.name}
                  onChange={(value) => setContactField("name", value)}
                />
                <InputLike
                  label={t.contact.formLabels.contact}
                  name="contact"
                  placeholder={t.contact.formPlaceholders.contact}
                  value={contactForm.contact}
                  onChange={(value) => setContactField("contact", value)}
                />
                <div className="md:col-span-2">
                  <InputLike
                    label={t.contact.formLabels.activity}
                    name="activity"
                    autoComplete="organization"
                    placeholder={t.contact.formPlaceholders.activity}
                    value={contactForm.activity}
                    onChange={(value) => setContactField("activity", value)}
                  />
                </div>
                <div className="md:col-span-2">
                  <InputLike
                    label={t.contact.formLabels.objective}
                    name="objective"
                    placeholder={t.contact.formPlaceholders.objective}
                    value={contactForm.objective}
                    onChange={(value) => setContactField("objective", value)}
                    error={objectiveMissing ? t.contact.objectiveRequired : undefined}
                    tall
                  />
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 border-t border-[var(--border)] pt-7 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-xs leading-5 text-[var(--text-soft)]">
                  {isItalian
                    ? "Il messaggio si apre in WhatsApp già compilato: potete rileggerlo prima di inviarlo."
                    : "The message opens in WhatsApp already filled in, so you can check it before sending."}
                </p>
                <Button
                  size="lg"
                  className="w-full max-[359px]:px-4 max-[359px]:text-[15px] sm:w-auto"
                  type="submit"
                >
                  {t.contact.evaluate} <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
