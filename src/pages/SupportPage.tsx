import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { SupportSection } from "@/components/SupportUs";
import { useLanguage } from "@/contexts/LanguageContext";
import { PageHero } from "@/components/Ui";
import { usePageSeo } from "@/hooks/usePageSeo";
import { publications } from "@/lib/publications";
import { projects } from "@/lib/projects";

/**
 * Research support page. Donations are personal and kept apart from the
 * company's services: the page says who receives them, what they pay for
 * and what they do not buy, before showing the donation widget.
 */
export default function SupportPage() {
  const { language } = useLanguage();
  const isItalian = language === "it";
  const openSourceCount = projects.filter((project) => project.repo).length;

  usePageSeo({
    titleIt: "Sostieni la ricerca | Arras Industries",
    titleEn: "Support research | Arras Industries",
    descriptionIt:
      "Donazioni personali a sostegno della ricerca di Silvio Meneguzzo su blockchain e DLT: articoli scientifici, codice open source e demo pubbliche.",
    descriptionEn:
      "Personal donations supporting Silvio Meneguzzo's research on blockchain and DLT: scientific papers, open-source code and public demos.",
    keywordsIt: [
      "ricerca blockchain open source",
      "donazioni ricerca DLT",
      "Silvio Meneguzzo",
    ],
    keywordsEn: [
      "open-source blockchain research",
      "DLT research donations",
      "Silvio Meneguzzo",
    ],
    path: "/support",
    jsonLd: [],
  });

  const outputs = isItalian
    ? [
        {
          title: `${publications.length} articoli scientifici`,
          text: "Pubblicati su riviste e conferenze, con i testi elencati nel portfolio.",
        },
        {
          title: `${openSourceCount} progetti open source`,
          text: "Il codice è pubblico su GitHub e chiunque può riusarlo.",
        },
        {
          title: "Demo pubbliche",
          text: "Alcuni prototipi restano online, come DAO Portal, così i risultati si possono provare e non solo leggere.",
        },
      ]
    : [
        {
          title: `${publications.length} scientific papers`,
          text: "Published in journals and conferences, and listed in the portfolio.",
        },
        {
          title: `${openSourceCount} open-source projects`,
          text: "The code is public on GitHub and anyone can reuse it.",
        },
        {
          title: "Public demos",
          text: "Some prototypes stay online, such as DAO Portal, so the results can be tried as well as read.",
        },
      ];

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-14 md:px-6 md:pt-20">
        <div className="border-b border-[var(--border)] pb-16 md:pb-20">
          <PageHero
            title={
              isItalian ? (
                <>
                  Sostenete la ricerca <span className="hl">aperta.</span>
                </>
              ) : (
                <>
                  Support open <span className="hl">research.</span>
                </>
              )
            }
            description={
              isItalian
                ? "Questa pagina non riguarda i servizi dello studio. Silvio Meneguzzo, che ne è il tech lead, fa ricerca su blockchain e DLT e ne pubblica i risultati in forma aperta; le donazioni sostengono questo lavoro."
                : "This page is not about the studio's services. Silvio Meneguzzo, its tech lead, does research on blockchain and DLT and publishes the results openly; donations support this work."
            }
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-16 md:px-6 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <h2 className="max-w-xl text-[2rem] leading-[1.12] md:text-[2.6rem] md:leading-[1.1]">
              {isItalian ? "Cosa sostenete" : "What you support"}
            </h2>
            <ul className="mt-8 border-t border-[var(--border)]">
              {outputs.map((item) => (
                <li key={item.title} className="border-b border-[var(--border)] py-5">
                  <div className="text-[15px] font-semibold text-[var(--text)]">{item.title}</div>
                  <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{item.text}</p>
                </li>
              ))}
            </ul>
            <Link
              to="/portfolio"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--text)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--accent-bright)]"
            >
              {isItalian ? "Vedete articoli e progetti" : "See papers and projects"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div>
            <h2 className="max-w-xl text-[2rem] leading-[1.12] md:text-[2.6rem] md:leading-[1.1]">
              {isItalian ? "Come funzionano le donazioni" : "How donations work"}
            </h2>
            <div className="mt-8 space-y-5 text-[15px] leading-7 text-[var(--text-muted)]">
              <p>
                {isItalian
                  ? "Le donazioni vanno a Silvio Meneguzzo come persona e non ad Arras Industries: per questo il conto PayPal e gli indirizzi dei wallet sono personali."
                  : "Donations go to Silvio Meneguzzo personally and not to Arras Industries, which is why the PayPal account and the wallet addresses are personal."}
              </p>
              <p>
                {isItalian
                  ? "Sono donazioni libere: non pagano un servizio, non danno diritto a fattura e non danno priorità o condizioni diverse nei progetti con i clienti."
                  : "They are voluntary gifts: they do not pay for a service, they do not come with an invoice, and they give no priority or different terms in client projects."}
              </p>
              <p>
                {isItalian
                  ? "Per lavorare con lo studio a un progetto, scriveteci invece dalla sezione contatti."
                  : "To work with the studio on a project, contact us through the contact section instead."}{" "}
                <Link
                  to="/#contatto"
                  className="font-medium text-[var(--text)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--accent-bright)]"
                >
                  {isItalian ? "Contatti" : "Contact"}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <SupportSection />
      <Footer />
    </>
  );
}
