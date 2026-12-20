import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/config/site";
import { buildWhatsAppUrl, EMPTY_CONTACT_FORM } from "@/lib/contact";
import { cn } from "@/lib/utils";
import type { Language, Translations } from "@/lib/translations";

/** A navigation entry of the header. */
export interface NavEntry {
  to: string;
  label: string;
}

const CONTACT_ROW_CLASS =
  "ui flex min-h-14 items-center gap-3 border-b border-[var(--border)] text-[var(--text)]";

/**
 * Full-height menu below the header bar on screens under 1024px. It stays
 * in the document and is collapsed with a grid-rows transition; while
 * closed it is inert, so neither Tab nor a screen reader can enter it.
 */
export function MobileMenu({
  open,
  links,
  language,
  t,
  onNavigate,
  settings,
}: {
  open: boolean;
  links: NavEntry[];
  language: Language;
  t: Translations;
  /** Called when a link is chosen, to close the menu. */
  onNavigate: () => void;
  /** Controls that do not fit in the bar on narrow screens. */
  settings: ReactNode;
}) {
  return (
    <div
      id="mobile-menu"
      inert={!open}
      className={cn(
        "grid bg-[var(--page-bg)] transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none lg:hidden",
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
      )}
    >
      <div className="overflow-hidden">
        <nav
          aria-label={t.header.menu}
          className="mx-auto flex h-[calc(100dvh-var(--header-h))] max-w-7xl flex-col overflow-y-auto border-t border-[var(--border)] px-4 pb-8 md:px-6"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  "flex min-h-14 items-center border-b border-[var(--border)] font-display text-[1.375rem] font-semibold tracking-[var(--tk-display)] transition-colors duration-150",
                  isActive
                    ? "text-[var(--text)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}

          <div className="mt-auto pt-8">
            <div className="section-rule" aria-hidden />
            <a href={`tel:${SITE.phoneE164}`} onClick={onNavigate} className={CONTACT_ROW_CLASS}>
              <Phone aria-hidden className="h-4 w-4 text-[var(--text-muted)]" />
              <span className="num">{SITE.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppUrl(EMPTY_CONTACT_FORM, language)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onNavigate}
              className={CONTACT_ROW_CLASS}
            >
              <MessageCircle aria-hidden className="h-4 w-4 text-[var(--text-muted)]" />
              {t.header.whatsapp}
              <span className="sr-only"> ({t.common.newTab})</span>
            </a>
            {settings}
          </div>
        </nav>
      </div>
    </div>
  );
}
