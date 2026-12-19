import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { buttonVariants } from "@/components/Button/Button";
import { usePageSeo } from "@/hooks/usePageSeo";

export default function NotFoundPage() {
  const { language } = useLanguage();
  const isIt = language === "it";
  const { pathname } = useLocation();

  // Unknown URLs are served with HTTP 200 by the SPA rewrite, so mark them
  // noindex to keep them out of search results (soft 404).
  usePageSeo({
    titleIt: "Pagina non trovata | Arras Industries",
    titleEn: "Page not found | Arras Industries",
    descriptionIt:
      "L'indirizzo potrebbe essere sbagliato, oppure la pagina è stata spostata.",
    descriptionEn: "The address may be wrong, or the page has been moved.",
    keywordsIt: [],
    keywordsEn: [],
    path: pathname,
    jsonLd: [],
    noindex: true,
  });

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-4 py-24 md:px-6">
      <h1 className="max-w-[16ch] text-[2.6rem] leading-[1.1] tracking-[var(--tk-hero)] sm:text-6xl sm:leading-[1.06] lg:text-[4.6rem]">
        {isIt ? (
          <>
            Questa pagina <span className="hl">non esiste.</span>
          </>
        ) : (
          <>
            This page <span className="hl">doesn't exist.</span>
          </>
        )}
      </h1>
      <p className="mt-6 max-w-lg text-lg leading-8 text-[var(--text-muted)]">
        {isIt
          ? "L'indirizzo potrebbe essere sbagliato, oppure la pagina è stata spostata."
          : "The address may be wrong, or the page has been moved."}
      </p>
      <div className="mt-9">
        <Link to="/" className={buttonVariants({ size: "lg" })}>
          {isIt ? "Tornate alla home" : "Back to home"} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
