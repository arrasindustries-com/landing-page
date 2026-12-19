import { Footer } from "@/components/Footer";
import { SupportSection } from "@/components/SupportUs";
import { useLanguage } from "@/contexts/LanguageContext";
import { PageHero } from "@/components/Ui";
import { usePageSeo } from "@/hooks/usePageSeo";

export default function SupportPage() {
  const { language } = useLanguage();
  const isItalian = language === "it";

  usePageSeo({
    titleIt: "Donazioni | Arras Industries",
    titleEn: "Donate | Arras Industries",
    descriptionIt:
      "Se il nostro lavoro open source e di ricerca vi è utile, potete sostenerlo con una donazione in criptovaluta o via PayPal.",
    descriptionEn:
      "If our open-source and research work is useful to you, you can support it with a crypto or PayPal donation.",
    keywordsIt: [
      "supporto arras industries",
      "donazioni sviluppo software",
      "supporta innovazione web3",
    ],
    keywordsEn: [
      "support arras industries",
      "software innovation donations",
      "support web3 experimentation",
    ],
    path: "/support",
    jsonLd: [],
  });

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-14 md:px-6 md:pt-20">
        <div className="border-b border-[var(--border)] pb-16 md:pb-20">
          <PageHero
            title={
              isItalian ? (
                <>
                  Sostenete la nostra <span className="hl">ricerca.</span>
                </>
              ) : (
                <>
                  Support our <span className="hl">research.</span>
                </>
              )
            }
            description={
              isItalian
                ? "Pubblichiamo codice open source e articoli scientifici, e sviluppiamo prototipi anche al di fuori dei progetti per i clienti."
                : "We publish open-source code and scientific papers, and build prototypes outside client projects as well."
            }
          />
        </div>
      </section>

      <SupportSection />
      <Footer />
    </>
  );
}
