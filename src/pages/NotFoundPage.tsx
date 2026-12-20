import { Fragment, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { buttonVariants } from "@/components/Button/Button";
import { MAIN_NAV_LINKS } from "@/config/navigation";
import { notFoundContent } from "@/content/notFound";
import { usePageSeo } from "@/hooks/usePageSeo";
import { useFooterCta } from "@/layouts/footerCta";
import { notFoundSeo } from "@/seo/pages/notFound";

/** Page shown for unknown URLs, with links to the main pages. */
export default function NotFoundPage() {
  const { t, language } = useLanguage();
  const { pathname } = useLocation();
  const copy = notFoundContent[language];
  useFooterCta(false);

  // Not indexed and without a canonical URL, so unknown addresses stay out
  // of search results.
  usePageSeo(useMemo(() => notFoundSeo(pathname), [pathname]));

  const links = MAIN_NAV_LINKS.map((link) => ({ to: link.to, label: t.nav[link.label] }));

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-4 py-24 md:px-6">
      <h1 className="max-w-[16ch]">{copy.title}</h1>
      <p className="lead mt-6 max-w-lg text-[var(--text-muted)]">{copy.text}</p>
      <div className="mt-9">
        <Link to="/" className={buttonVariants({ size: "lg" })}>
          {copy.home} <ArrowRight aria-hidden className="h-4 w-4" />
        </Link>
      </div>
      <div className="section-rule mt-14 max-w-3xl" aria-hidden />
      <p className="ui max-w-3xl pt-5 text-base font-normal leading-7 text-[var(--text-muted)]">
        {copy.goTo}{" "}
        {links.map((link, index) => (
          <Fragment key={link.to}>
            <Link
              to={link.to}
              className="inline-block whitespace-nowrap py-2 font-medium text-[var(--text)] underline decoration-[var(--border)] decoration-1 underline-offset-[6px] transition-colors duration-150 hover:decoration-[var(--accent-bright)]"
            >
              {link.label}
            </Link>
            {index < links.length - 1 ? ", " : "."}
          </Fragment>
        ))}
      </p>
    </section>
  );
}
