import { Link } from "react-router-dom";
import { ArrowRight, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { NAV_LINKS } from "@/config/navigation";
import { SITE } from "@/config/site";
import { SiteLogo } from "@/components/SiteLogo";
import { buttonVariants } from "@/components/Button/Button";
import { TitleBlock } from "@/components/TitleBlock";
import { buildWhatsAppUrl, EMPTY_CONTACT_FORM } from "@/lib/contact";
import { buildLegalLine } from "@/lib/legal";
import type { FooterCta } from "@/layouts/footerCta";

const LINK_CLASS =
  "ui inline-flex min-h-11 w-fit items-center text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--accent)]";

/** Call-to-action band shown above the footer columns on most pages. */
function FooterBand({ cta }: { cta: FooterCta }) {
  const { t } = useLanguage();
  return (
    <div className="border-b border-[var(--border)] py-16 md:py-24">
      <h2 className="max-w-[22ch]">{cta.title}</h2>
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
        <p className="lead max-w-[40rem] text-[var(--text-muted)]">{cta.subtitle}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/contatti" className={buttonVariants({ size: "lg" })}>
            {cta.buttonText} <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
          <a
            href={`mailto:${SITE.email}`}
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            <Mail aria-hidden className="h-4 w-4" />
            {t.footer.cta.email}
          </a>
        </div>
      </div>
    </div>
  );
}

/**
 * Site footer, rendered once by RootLayout outside <main>.
 * `cta` is the band above the columns: undefined shows the default text,
 * null hides the band.
 */
export function Footer({ cta, inert }: { cta?: FooterCta | null; inert?: boolean }) {
  const { t, language } = useLanguage();
  const pages = NAV_LINKS.map((link) => ({ to: link.to, label: t.nav[link.label] }));
  const profiles = [
    { label: "GitHub", url: SITE.legal.githubUrl },
    { label: "LinkedIn", url: SITE.legal.linkedinUrl },
  ].filter((profile): profile is { label: string; url: string } => profile.url !== null);
  const band =
    cta === null
      ? null
      : (cta ?? {
          title: t.footer.cta.title,
          subtitle: t.footer.cta.subtitle,
          buttonText: t.cta.requestCall,
        });
  const legalLine = buildLegalLine(
    SITE.legal,
    SITE.name,
    new Date().getFullYear(),
    t.footer.legal,
  );

  return (
    <footer inert={inert} className="on-ink w-full">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {band ? <FooterBand cta={band} /> : null}

        <div className="grid gap-10 py-14 md:grid-cols-[1.4fr_0.8fr_1fr] md:gap-12">
          <div className="space-y-5">
            <SiteLogo onInk alt={SITE.name} className="h-12" />
            <p className="body-sm max-w-sm text-[var(--text-muted)]">{t.footer.description}</p>
          </div>

          <nav aria-label={t.footer.pages}>
            <h2 className="ui mb-2 font-semibold tracking-normal text-[var(--text)] [font-stretch:100%]">
              {t.footer.pages}
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-1">
              {pages.map((page) => (
                <li key={page.to}>
                  <Link to={page.to} className={LINK_CLASS}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="ui mb-2 font-semibold tracking-normal text-[var(--text)] [font-stretch:100%]">
              {t.footer.contact}
            </h2>
            <ul>
              <li>
                <a href={`mailto:${SITE.email}`} className={`${LINK_CLASS} break-all`}>
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={`tel:${SITE.phoneE164}`} className={LINK_CLASS}>
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(EMPTY_CONTACT_FORM, language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                >
                  WhatsApp
                  <span className="sr-only"> ({t.common.newTab})</span>
                </a>
              </li>
              {profiles.map((profile) => (
                <li key={profile.label}>
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK_CLASS}
                  >
                    {profile.label}
                    <span className="sr-only"> ({t.common.newTab})</span>
                  </a>
                </li>
              ))}
              <li className="ui flex min-h-11 items-center text-[var(--text-muted)]">
                {t.footer.location}
              </li>
            </ul>
          </div>
        </div>

        {/* Side by side only from 1024px: at 768px the two do not fit on one line. */}
        <div className="flex flex-col gap-6 border-t border-[var(--border)] py-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="label order-2 text-[var(--text-muted)] lg:order-1">
            {/* A part moves to the next line whole, it is not split. */}
            {legalLine.map((part, index) => (
              <span key={part} className="inline-block">
                {part}
                {index < legalLine.length - 1 ? "\u00a0·\u00a0" : ""}
              </span>
            ))}
          </p>
          <div className="order-1 sm:w-fit lg:order-2">
            <TitleBlock labels={t.footer.titleBlock} />
          </div>
        </div>
      </div>
    </footer>
  );
}
