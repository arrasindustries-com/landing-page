import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { SITE_ORIGIN } from "@/config/site";
import { usePageSeo } from "@/hooks/usePageSeo";
import { Footer } from "@/components/Footer";
import { PublicationRow, WebsiteCard } from "@/components/Portfolio";
import { PageHero } from "@/components/Ui";
import { KEEP_SCROLL_STATE } from "@/lib/utils";
import { projects, websites } from "@/lib/projects";
import {
  publications,
  publicationTypeLabels,
  publicationTypeOrder,
  type PublicationType,
} from "@/lib/publications";

type Tab = "projects" | "websites" | "publications";
type PubCategory = PublicationType | "all";

/** Name of the query parameter that selects the tab, as in "?tab=websites". */
const TAB_PARAM = "tab";

/** Tab named by the query string; anything else gives the projects tab. */
function tabFromParam(value: string | null): Tab {
  return value === "websites" || value === "publications" ? value : "projects";
}

export default function PortfolioPage() {
  const { language } = useLanguage();
  const isIt = language === "it";
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = tabFromParam(searchParams.get(TAB_PARAM));
  // The tab lives in the URL so that other pages can link to it. The entry
  // is replaced and the scroll position kept: switching tab is not a new page.
  const setTab = (next: Tab) => {
    setSearchParams(next === "projects" ? {} : { [TAB_PARAM]: next }, {
      replace: true,
      state: KEEP_SCROLL_STATE,
    });
  };
  const [pubCategory, setPubCategory] = useState<PubCategory>("all");

  // Type groups that actually have publications, in display order.
  const availableTypes = publicationTypeOrder.filter((type) =>
    publications.some((p) => p.type === type),
  );
  const siteOrigin = SITE_ORIGIN;

  usePageSeo({
    titleIt: "Portfolio | Arras Industries",
    titleEn: "Portfolio | Arras Industries",
    descriptionIt:
      "Il software, i siti web e le pubblicazioni scientifiche di Arras Industries, con i link al codice dei progetti pubblicato su GitHub.",
    descriptionEn:
      "The software, websites and scientific publications of Arras Industries, with links to the project code published on GitHub.",
    keywordsIt: [
      "portfolio arras industries",
      "progetti software",
      "progetti web3",
      "progetti blockchain",
    ],
    keywordsEn: [
      "arras industries portfolio",
      "software projects",
      "web3 projects",
      "blockchain projects",
    ],
    path: "/portfolio",
    jsonLd: [
      {
        "@type": "CollectionPage",
        "@id": `${siteOrigin}/portfolio#portfolio`,
        url: `${siteOrigin}/portfolio`,
        name: isIt ? "Portfolio" : "Portfolio",
        inLanguage: isIt ? "it-IT" : "en-GB",
        hasPart: [
          ...projects.map((p) => ({
            "@type": "SoftwareSourceCode",
            name: p.name,
            description: isIt ? p.description.it : p.description.en,
            ...(p.repo ? { codeRepository: p.repo } : {}),
            url: p.url,
          })),
          ...websites.map((site) => ({
            "@type": "WebSite",
            name: site.name,
            description: isIt ? site.description.it : site.description.en,
            url: site.url,
          })),
          ...publications.map((pub) => ({
            "@type": "ScholarlyArticle",
            headline: pub.title,
            author: pub.authors.map((name) => ({ "@type": "Person", name })),
            isPartOf: pub.venue,
            datePublished: String(pub.year),
            ...(pub.doi ? { sameAs: `https://doi.org/${pub.doi}` } : {}),
            ...(pub.url ? { url: pub.url } : {}),
          })),
        ],
      },
    ],
  });

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-24 pt-14 md:px-6 md:pb-32 md:pt-20">
        <PageHero
          title={
            isIt ? (
              <>
                Progetti <span className="hl">e ricerca.</span>
              </>
            ) : (
              <>
                Projects <span className="hl">and research.</span>
              </>
            )
          }
          description={
            isIt
              ? "Il codice dei progetti è pubblico su GitHub."
              : "The project code is public on GitHub."
          }
        />

        <div className="mt-16 flex gap-3 overflow-x-auto border-b border-[var(--border)] sm:gap-6 md:mt-20 md:gap-8">
          {(
            [
              { id: "projects", label: isIt ? "Progetti" : "Projects", count: projects.length },
              {
                id: "websites",
                label: isIt ? "Siti vetrina" : "Websites",
                count: websites.length,
              },
              {
                id: "publications",
                label: isIt ? "Pubblicazioni" : "Publications",
                count: publications.length,
              },
            ] as { id: Tab; label: string; count: number }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              aria-pressed={tab === item.id}
              className={[
                "relative -mb-px inline-flex shrink-0 items-baseline gap-1 border-b-2 py-4 text-[15px] font-semibold sm:gap-1.5 sm:text-[17px] transition-colors duration-300",
                tab === item.id
                  ? "border-[var(--accent-bright)] text-[var(--text)]"
                  : "border-transparent text-[var(--text-muted)] hover:text-[var(--text)]",
              ].join(" ")}
            >
              {item.label}
              <span className="num text-[15px] font-normal text-[var(--text-muted)]">
                ({item.count})
              </span>
            </button>
          ))}
        </div>

        {tab === "projects" && (
          <div className="mt-12 grid gap-x-5 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.article
                key={project.name}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 * index, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col"
              >
                <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border border-[var(--border)] bg-white transition-colors duration-300 group-hover:border-[var(--border-strong)]">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt=""
                      className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  ) : (
                    <span className="font-display text-6xl font-semibold text-[var(--text-soft)]">
                      {project.name.charAt(0)}
                    </span>
                  )}
                  <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center bg-[var(--surface-strong)] text-[var(--text)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h2 className="text-2xl">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="after:absolute after:inset-0 after:content-['']"
                    >
                      {project.name}
                      <span className="sr-only">{isIt ? " (si apre in una nuova scheda)" : " (opens in a new tab)"}</span>
                    </a>
                  </h2>
                </div>
                <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                  {isIt ? project.description.it : project.description.en}
                </p>

                {(project.repo || project.demo) && (
                  <div className="relative z-10 mt-5 flex flex-wrap gap-2">
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-[var(--border)] px-3 py-2 text-[13px] font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--text)] hover:text-[var(--text)]"
                      >
                        <Github className="h-4 w-4" />
                        Repository
                        <span className="sr-only">{isIt ? " (si apre in una nuova scheda)" : " (opens in a new tab)"}</span>
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-[var(--border)] px-3 py-2 text-[13px] font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--text)] hover:text-[var(--text)]"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Demo
                        <span className="sr-only">{isIt ? " (si apre in una nuova scheda)" : " (opens in a new tab)"}</span>
                      </a>
                    )}
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        )}

        {tab === "websites" && (
          <div className="mt-12 grid gap-x-5 gap-y-14 md:grid-cols-2">
            {websites.map((site, index) => (
              <WebsiteCard key={site.url} site={site} index={index} />
            ))}
          </div>
        )}

        {tab === "publications" && (
          <>
            <div className="mt-8 flex flex-wrap gap-2">
              {(["all", ...availableTypes] as PubCategory[]).map((cat) => {
                const label =
                  cat === "all"
                    ? isIt
                      ? "Tutte"
                      : "All"
                    : isIt
                      ? publicationTypeLabels[cat].it
                      : publicationTypeLabels[cat].en;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={pubCategory === cat}
                    onClick={() => setPubCategory(cat)}
                    className={[
                      "border px-3 py-2 text-[13px] font-medium transition-colors",
                      pubCategory === cat
                        ? "border-[var(--text)] bg-[var(--text)] text-[var(--page-bg)]"
                        : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]",
                    ].join(" ")}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="mt-10 space-y-12">
            {availableTypes
              .filter((type) => pubCategory === "all" || pubCategory === type)
              .map((type) => ({
                type,
                items: publications
                  .filter((p) => p.type === type)
                  .sort((a, b) => b.year - a.year),
              }))
              .map((group) => (
                <div key={group.type}>
                  <h2 className="text-xl leading-snug md:text-2xl">
                    {isIt
                      ? publicationTypeLabels[group.type].it
                      : publicationTypeLabels[group.type].en}
                  </h2>
                  <div className="mt-5 border-t border-[var(--border)]">
                    {group.items.map((pub, index) => (
                      <PublicationRow key={pub.title} publication={pub} index={index} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
      <Footer />
    </>
  );
}
