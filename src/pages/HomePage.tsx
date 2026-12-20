import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Button, buttonVariants } from "@/components/Button/Button";
import { Footer } from "@/components/Footer";
import { InputLike } from "@/components/Input/InputLike";
import { Index, Marquee, MotionToggle, PageHero, SectionHeading, reveal } from "@/components/Ui";
import { FrameCrossfade } from "@/components/Visual/FrameCrossfade";
import { useLanguage } from "@/contexts/LanguageContext";
import { SITE, SITE_ORIGIN } from "@/config/site";
import { usePageSeo } from "@/hooks/usePageSeo";
import { projects } from "@/lib/projects";
import { publications } from "@/lib/publications";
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
      "Arras Industries is a software engineering studio that builds custom management software, websites and blockchain integrations for SMBs, from analysis to support after release.",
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
            ]
          : [
              "Management software development",
              "Website development",
              "Web3 integrations",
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
        titleA: "Progettiamo e sviluppiamo il software che ",
        titleAccent: "fa lavorare meglio",
        titleB: " la vostra azienda.",
        body: "Realizziamo gestionali su misura, siti web e integrazioni blockchain per aziende.",
        primary: "Prenotate una call gratuita",
        secondary: "Guardate i progetti",
      }
    : {
        titleA: "We design and build the software that ",
        titleAccent: "makes your business",
        titleB: " run better.",
        body: "We develop custom management software, websites and blockchain integrations for companies.",
        primary: "Book a free call",
        secondary: "See our work",
      };

  const credentials = isItalian
    ? [
        { value: "PhD", label: "in blockchain e DLT" },
        { value: "2", label: "lauree magistrali in cybersecurity" },
        { value: String(publications.length), label: "pubblicazioni scientifiche" },
        { value: String(projects.length), label: "progetti open source" },
      ]
    : [
        { value: "PhD", label: "in blockchain and DLT" },
        { value: "2", label: "master's degrees in cybersecurity" },
        { value: String(publications.length), label: "scientific publications" },
        { value: String(projects.length), label: "open-source projects" },
      ];

  const capabilities = isItalian
    ? [
        "Gestionali su misura",
        "Siti web e SEO tecnica",
        "Integrazioni API",
        "Dashboard e reportistica",
        "Smart contract",
        "Notarizzazione on-chain",
        "Sicurezza applicativa",
        "Automazione dei processi",
      ]
    : [
        "Custom management software",
        "Websites & technical SEO",
        "API integrations",
        "Dashboards & reporting",
        "Smart contracts",
        "On-chain notarization",
        "Application security",
        "Process automation",
      ];

  const serviceMeta = [
    { href: "/gestionali", image: "/assets/gestionali/Gestionali_1.webp", pos: "70% center" },
    { href: "/siti-web", image: "/assets/websites/Websites_1.webp", pos: "60% center" },
    { href: "/web3", image: "/assets/blockchain/Blockchain_1.webp", pos: "65% center" },
  ];
  const serviceCards = t.services.services.map((service, index) => ({
    ...serviceMeta[index],
    title: service.title,
    subtitle: service.subtitle,
    points: service.points.slice(0, 3),
  }));

  const reasons = isItalian
    ? [
        {
          title: "Nessun intermediario",
          desc: "Non ci sono account manager: chi raccoglie le vostre richieste è la stessa persona che progetta e scrive il software.",
        },
        {
          title: "Studi e ricerca",
          desc: "Il nostro tech lead ha un dottorato su blockchain e DLT, e le nostre pubblicazioni su riviste e conferenze sono elencate nel portfolio.",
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
          desc: "Our tech lead holds a PhD in blockchain and DLT, and our journal and conference papers are listed in the portfolio.",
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
      <section className="relative mx-auto max-w-7xl px-4 pt-14 md:px-6 md:pt-24">
        <PageHero
          size="xl"
          title={
            <>
              {hero.titleA}
              <span className="hl">{hero.titleAccent}</span>
              {hero.titleB}
            </>
          }
          description={hero.body}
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
          className="relative mt-16 md:mt-20"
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

        <motion.dl
          {...reveal}
          className="mt-14 grid grid-cols-2 border-t border-[var(--border)] md:grid-cols-4"
        >
          {credentials.map((item, index) => (
            <div
              key={item.label}
              className={[
                "flex flex-col-reverse py-7 pr-4",
                index % 2 === 1 ? "pl-6 border-l border-[var(--border)]" : "",
                index >= 2 ? "border-t border-[var(--border)] md:border-t-0" : "",
                index === 2 ? "md:pl-6 md:border-l" : "",
              ].join(" ")}
            >
              {/* Label first in the DOM so it is read and copied once, value
                  shown on top through flex-col-reverse. */}
              <dt className="mt-2 text-sm text-[var(--text-muted)]">{item.label}</dt>
              <dd className="num font-display text-4xl font-semibold tracking-[var(--tk-display)] md:text-5xl">
                {item.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </section>

      {/* ───────────────────────── Services ───────────────────────── */}
      <section id="servizi" className="mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-32">
        <motion.div {...reveal}>
          <SectionHeading
            title={
              isItalian ? (
                <>
                  Gestionali, siti web e blockchain, sviluppati con <span className="hl">lo stesso metodo.</span>
                </>
              ) : (
                <>
                  Management software, websites and blockchain, built with <span className="hl">the same method.</span>
                </>
              )
            }
          />
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {serviceCards.map((service, index) => (
            <motion.div
              key={service.href}
              {...reveal}
              transition={{ ...reveal.transition, delay: index * 0.08 }}
            >
              <Link
                to={service.href}
                className="card-hover group flex h-full flex-col border border-[var(--border)] bg-[var(--surface)] focus-visible:outline-offset-4"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--border)]">
                  <img
                    src={service.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    style={{ objectPosition: service.pos }}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <h3 className="text-[1.6rem] leading-tight">{service.title}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-[var(--text-muted)]">
                    {service.subtitle}
                  </p>
                  <ul className="mt-6 space-y-3 border-t border-[var(--border)] pt-6">
                    {service.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-6 text-[var(--text-muted)]">
                        <span className="mt-[9px] h-px w-3 shrink-0 bg-[var(--accent-bright)]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-[var(--text)]">
                    {isItalian ? "Dettagli del servizio" : "Explore the service"}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ───────────────────────── Why us ───────────────────────── */}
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
            <p className="mt-6 max-w-md text-[15px] leading-7 text-[var(--text-muted)]">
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
                  {isItalian ? "Il nostro team" : "Meet the team"}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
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
                  <p className="mt-3 max-w-lg text-[15px] leading-7 text-[var(--text-muted)]">
                    {reason.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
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
              aside={
                isItalian
                  ? "Ogni fase si chiude con una consegna, e passiamo alla successiva solo quando siete d'accordo."
                  : "Each phase ends with a deliverable, and we move on to the next one only when you agree."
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

      {/* ───────────────────────── Contact ───────────────────────── */}
      <section id="contatto" className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 md:px-6 md:py-32 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <motion.div {...reveal} className="flex min-w-0 flex-col">
            <h2 className="text-[2.1rem] leading-[1.12] md:text-[3.1rem] md:leading-[1.1]">
              {t.contact.title}
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-7 text-[var(--text-muted)]">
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
