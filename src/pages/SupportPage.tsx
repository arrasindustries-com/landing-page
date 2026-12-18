import { Footer } from "@/components/Footer";
import { SupportSection } from "@/components/SupportUs";
import { useLanguage } from "@/contexts/LanguageContext";
import { PageHero } from "@/components/Ui";
import { usePageSeo } from "@/hooks/usePageSeo";

export default function SupportPage() {
  const { language } = useLanguage();
  const isItalian = language === "it";

  usePageSeo({
    titleIt: "Supporto | Arras Industries",
    titleEn: "Support | Arras Industries",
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
                  Sostieni la nostra <span className="hl">ricerca.</span>
                </>
              ) : (
                <>
                  Support our <span className="hl">research.</span>
                </>
              )
            }
            description={
              <>
                {isItalian
                  ? "Pubblichiamo codice e articoli e costruiamo prototipi che non sempre nascono da una richiesta di un cliente, e se questo lavoro vi è utile potete aiutarci a portarlo avanti."
                  : "We publish code and papers and build prototypes that do not always come from a client request, and if this work is useful to you, you can help us keep it going."}
                <span className="mt-4 block text-sm leading-6 text-[var(--text-soft)]">
                  {isItalian
                    ? "Le donazioni sono facoltative e non sostituiscono i progetti per i clienti."
                    : "Donations are optional and do not replace client work."}
                </span>
              </>
            }
          />
        </div>
      </section>

      <SupportSection />
      <Footer />
    </>
  );
}
