import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { buttonVariants } from "@/components/Button/Button";

export type FooterCta = {
  title: ReactNode;
  subtitle: ReactNode;
  buttonText: string;
};

export function Footer({ cta }: { cta?: FooterCta | false }) {
  const { t, language } = useLanguage();
  const isIt = language === "it";
  const sections = [
    { to: "/gestionali", label: t.nav.management },
    { to: "/siti-web", label: t.nav.websites },
    { to: "/web3", label: t.nav.innovation },
    { to: "/portfolio", label: t.nav.portfolio },
    { to: "/about", label: t.nav.about },
    { to: "/support", label: t.nav.support },
  ];
  const phoneHref = `tel:${t.footer.phone.replace(/\s+/g, "")}`;

  const defaultCta: FooterCta = isIt
    ? {
        title: (
          <>
            Raccontateci il <span className="hl-ink">vostro progetto.</span>
          </>
        ),
        subtitle:
          "In una call gratuita di 20 minuti ci spiegate di cosa avete bisogno, e vi rispondiamo entro 1-2 giorni lavorativi.",
        buttonText: t.nav.letsTalk,
      }
    : {
        title: (
          <>
            Tell us about <span className="hl-ink">your project.</span>
          </>
        ),
        subtitle:
          "In a free 20-minute call you tell us what you need, and we reply within 1-2 business days.",
        buttonText: t.nav.letsTalk,
      };
  const block = cta === false ? null : (cta ?? defaultCta);

  return (
    <footer className="on-ink relative w-full overflow-hidden border-t border-[var(--ink-2)] bg-[var(--ink)] text-[var(--ink-text)]">

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        {block ? (
          <div className="border-b border-[var(--ink-border)] py-20 md:py-28">
            <h2 className="max-w-4xl text-[2.4rem] leading-[1.1] text-[var(--ink-text)] md:text-[4rem] md:leading-[1.06]">
              {block.title}
            </h2>
            <div className="mt-12 grid gap-8 border-t border-[var(--ink-border)] pt-8 md:mt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16">
              <p className="max-w-xl text-[15px] leading-7 text-[var(--ink-muted)]">
                {block.subtitle}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/#contatto"
                  className={buttonVariants({ variant: "inverse", size: "lg" })}
                >
                  {block.buttonText} <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`mailto:${t.footer.email}`}
                  className={buttonVariants({ variant: "inkOutline", size: "lg" })}
                >
                  <Mail className="h-4 w-4" />
                  {isIt ? "Scriveteci una email" : "Send us an email"}
                </a>
              </div>
            </div>
          </div>
        ) : null}

        <div className="grid gap-12 py-14 md:grid-cols-[1.4fr_0.8fr_1fr]">
          <div className="space-y-5">
            <img
              width={550}
              height={140}
              src="/images/arras_loghi/arras-logo-dark.svg"
              alt="Arras Industries"
              className="h-12 w-auto"
              loading="lazy"
            />
            <p className="max-w-sm text-sm leading-6 text-[var(--ink-muted)]">
              {t.footer.description}
            </p>
          </div>

          <div>
            <div className="mb-5 text-[15px] font-semibold text-[var(--ink-text)]">
              {t.footer.sections}
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm md:grid-cols-1">
              {sections.map((section) => (
                <Link
                  key={section.to}
                  to={section.to}
                  className="w-fit text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink-accent)]"
                >
                  {section.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-5 text-[15px] font-semibold text-[var(--ink-text)]">
              {t.footer.contacts}
            </div>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href={`mailto:${t.footer.email}`}
                className="group inline-flex w-fit items-center gap-1.5 break-all text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink-accent)]"
              >
                {t.footer.email}
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-50 transition-opacity group-hover:opacity-100" />
              </a>
              <a
                href={phoneHref}
                className="w-fit text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink-accent)]"
              >
                {t.footer.phone}
              </a>
              <span className="text-[var(--ink-muted)]">{t.footer.location}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-[var(--ink-border)] py-6 text-[13px] text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <span>
            {t.footer.copyright.replace("{year}", String(new Date().getFullYear()))}
          </span>
          <span>{isIt ? "Progettato e sviluppato in Italia" : "Designed and built in Italy"}</span>
        </div>
      </div>
    </footer>
  );
}
