import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { SITE_ORIGIN } from "@/config/site";
import { usePageSeo } from "@/hooks/usePageSeo";
import { Footer } from "@/components/Footer";
import { Index, PageHero, reveal } from "@/components/Ui";
import { publications } from "@/lib/publications";
import { projects } from "@/lib/projects";

type TeamMember = {
  name: string;
  role: string;
  image: string;
  imagePosition: string;
  description: string;
};

export default function AboutPage() {
  const { language } = useLanguage();
  const isIt = language === "it";
  const siteOrigin = SITE_ORIGIN;

  const team: TeamMember[] = isIt
    ? [
        {
          name: "Silvio Meneguzzo",
          role: "Software Architect · Tech Lead",
          image: "/images/team/silvio-800.webp",
          imagePosition: "center 22%",
          description:
            "Ha un dottorato di ricerca in Blockchain e DLT, conseguito nel Programma Nazionale di Dottorato, una laurea magistrale in ICT - Ingegneria delle Telecomunicazioni e una laurea triennale in Informatica. È il tech lead dello studio e si occupa di strategia di prodotto, architettura tecnica e priorità di sviluppo.",
        },
        {
          name: "Alessandro Mozzato",
          role: "Cybersecurity Engineer",
          image: "/images/team/alessandro-800.webp",
          imagePosition: "center 18%",
          description:
            "Ha una laurea triennale in Ingegneria Informatica e una laurea magistrale in Cybersecurity, e si occupa della sicurezza delle applicazioni e delle infrastrutture: individua i punti di attacco e definisce le misure di protezione nei progetti.",
        },
        {
          name: "Stefano Leto",
          role: "Software Engineer",
          image: "/images/team/ste-800.webp",
          imagePosition: "center 18%",
          description:
            "Ha una laurea triennale in Ingegneria Informatica e una laurea magistrale in Cybersecurity. Sviluppa il back end e il front end delle applicazioni web, le integrazioni tra i moduli e l'infrastruttura blockchain dei progetti web3, e ne cura la manutenzione.",
        },
      ]
    : [
        {
          name: "Silvio Meneguzzo",
          role: "Software Architect · Tech Lead",
          image: "/images/team/silvio-800.webp",
          imagePosition: "center 22%",
          description:
            "He holds a PhD from the Italian National PhD Program in Blockchain and DLT, an MSc in ICT - Telecommunications Engineering, and a BSc in Computer Science. He is the studio's tech lead and is responsible for product strategy, technical architecture and development priorities.",
        },
        {
          name: "Alessandro Mozzato",
          role: "Cybersecurity Engineer",
          image: "/images/team/alessandro-800.webp",
          imagePosition: "center 18%",
          description:
            "He holds a BSc in Computer Engineering and an MSc in Cybersecurity, and works on application and infrastructure security, identifying attack surfaces and defining protection measures in our projects.",
        },
        {
          name: "Stefano Leto",
          role: "Software Engineer",
          image: "/images/team/ste-800.webp",
          imagePosition: "center 18%",
          description:
            "He holds a BSc in Computer Engineering and an MSc in Cybersecurity. He develops the back end and front end of web applications, the integrations between modules and the blockchain infrastructure of web3 projects, and maintains the code.",
        },
      ];

  usePageSeo({
    titleIt: "Chi siamo | Arras Industries",
    titleEn: "About us | Arras Industries",
    descriptionIt:
      "Arras Industries è un team di tre ingegneri, con competenze in architettura software, blockchain e cybersecurity, che sviluppa gestionali, siti web e integrazioni web3.",
    descriptionEn:
      "Arras Industries is a team of three engineers, with backgrounds in software architecture, blockchain and cybersecurity, who build management software, websites and web3 integrations.",
    keywordsIt: [
      "team arras industries",
      "silvio meneguzzo",
      "silvio meneguzzo blockchain dlt",
      "società sviluppo software Italia",
      "software architect italy",
      "team cybersecurity e sviluppo web",
      "sviluppo gestionali e siti web",
    ],
    keywordsEn: [
      "arras industries team",
      "silvio meneguzzo",
      "silvio meneguzzo blockchain dlt",
      "software development company italy",
      "software architect italy",
      "cybersecurity and web development team",
      "custom software experts italy",
    ],
    path: "/about",
    ogImagePath: "/images/og/about.jpg",
    jsonLd: [
      {
        "@type": "AboutPage",
        "@id": `${siteOrigin}/about#about`,
        url: `${siteOrigin}/about`,
        name: isIt ? "Chi siamo" : "About us",
        inLanguage: isIt ? "it-IT" : "en-US",
      },
      {
        "@type": "Organization",
        "@id": `${siteOrigin}/#organization`,
        name: "Arras Industries",
        url: `${siteOrigin}/`,
        founder: {
          "@type": "Person",
          name: "Silvio Meneguzzo",
        },
        member: [
          {
            "@type": "Person",
            name: "Silvio Meneguzzo",
            jobTitle: "Software Architect, Tech Lead",
            alumniOf: [
              {
                "@type": "EducationalOrganization",
                name: "National Program in Blockchain and DLT",
              },
              {
                "@type": "EducationalOrganization",
                name: "MSc in ICT - Telecommunications Engineering",
              },
              {
                "@type": "EducationalOrganization",
                name: "BSc in Computer Science",
              },
            ],
            knowsAbout: [
              "Software architecture",
              "Blockchain",
              "DLT",
              "Product strategy",
            ],
          },
          {
            "@type": "Person",
            name: "Alessandro Mozzato",
            jobTitle: "Cybersecurity Engineer",
            knowsAbout: [
              "Application security",
              "Infrastructure security",
              "Cybersecurity",
            ],
          },
          {
            "@type": "Person",
            name: "Stefano Leto",
            jobTitle: "Software Engineer",
            knowsAbout: [
              "Software development",
              "Technical integration",
              "Codebase maintenance",
            ],
          },
        ],
      },
    ],
  });

  const principles = isIt
    ? [
        {
          title: "Capire il lavoro prima di scrivere codice",
          desc: "Prima di proporre una soluzione parliamo con chi userà il software e guardiamo come lavora oggi.",
        },
        {
          title: "Scelte tecniche che vi spieghiamo",
          desc: "Prima di procedere vi spieghiamo in parole semplici quali tecnologie usiamo e perché.",
        },
        {
          title: "Software che resta vostro",
          desc: "Il codice è documentato e gli accessi a server e servizi sono intestati a voi, così potete cambiare fornitore in qualsiasi momento.",
        },
      ]
    : [
        {
          title: "Understand the work before writing code",
          desc: "Before proposing a solution we talk to the people who will use the software and look at how they work today.",
        },
        {
          title: "Technical choices we explain",
          desc: "Before going ahead we explain in plain words which technologies we use and why.",
        },
        {
          title: "Software that stays yours",
          desc: "The code is documented and access to servers and services is in your name, so you can change provider at any time.",
        },
      ];

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-14 md:px-6 md:pt-20">
        <PageHero
          title={
            isIt ? (
              <>
                Chi siamo e <span className="hl">come lavoriamo.</span>
              </>
            ) : (
              <>
                Who we are and <span className="hl">how we work.</span>
              </>
            )
          }
          description={
            isIt
              ? "Siamo tre ingegneri: sviluppiamo gestionali, siti web e integrazioni blockchain e seguiamo ogni progetto anche dopo il rilascio."
              : "We are three engineers: we build management software, websites and blockchain integrations, and support every project after release."
          }
        />

        <div className="mt-16 grid gap-5 md:mt-20 md:grid-cols-3">
          {team.map((member, index) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 + 0.08 * index, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col border border-[var(--border)] bg-[var(--surface-strong)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden border-b border-[var(--border)] bg-[var(--surface)]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover grayscale-[0.35] transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                  style={{ objectPosition: member.imagePosition }}
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <h2 className="text-2xl">{member.name}</h2>
                <p className="mt-2 text-[15px] font-medium text-[var(--accent)]">
                  {member.role}
                </p>
                <p className="mt-5 border-t border-[var(--border)] pt-5 text-sm leading-6 text-[var(--text-muted)]">
                  {member.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-32">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <motion.div {...reveal} className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-[2.1rem] leading-[1.12] md:text-[3rem] md:leading-[1.1]">
              {isIt ? (
                <>
                  I principi che seguiamo <span className="hl">in ogni progetto.</span>
                </>
              ) : (
                <>
                  The principles we follow <span className="hl">on every project.</span>
                </>
              )}
            </h2>
            <dl className="mt-10 grid grid-cols-2 border-t border-[var(--border)]">
              <div className="flex flex-col-reverse py-6 pr-4">
                <dt className="mt-1 text-sm text-[var(--text-muted)]">
                  {isIt ? "pubblicazioni scientifiche" : "scientific publications"}
                </dt>
                <dd className="num font-display text-4xl font-semibold tracking-[var(--tk-display)]">{publications.length}</dd>
              </div>
              <div className="flex flex-col-reverse border-l border-[var(--border)] py-6 pl-6">
                <dt className="mt-1 text-sm text-[var(--text-muted)]">
                  {isIt ? "progetti open source" : "open-source projects"}
                </dt>
                <dd className="num font-display text-4xl font-semibold tracking-[var(--tk-display)]">{projects.length}</dd>
              </div>
            </dl>
          </motion.div>

          <div className="border-t border-[var(--border)]">
            {principles.map((item, index) => (
              <motion.div
                key={item.title}
                {...reveal}
                className="grid gap-5 border-b border-[var(--border)] py-9 md:grid-cols-[64px_1fr] md:py-11"
              >
                <Index n={index + 1} className="mt-2" />
                <div>
                  <h3 className="text-2xl md:text-[1.75rem]">{item.title}</h3>
                  <p className="mt-3 max-w-lg text-[15px] leading-7 text-[var(--text-muted)]">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
