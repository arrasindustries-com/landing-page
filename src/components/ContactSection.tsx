import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { useLanguage } from "@/contexts/LanguageContext";
import { SITE } from "@/config/site";
import { buildWhatsAppUrl, EMPTY_CONTACT_FORM } from "@/lib/contact";

/** Look of a small heading inside the contact block (h3 scale on an h2). */
export const SUBHEADING_CLASS = "mb-5 text-[1.25rem] [font-stretch:100%] md:text-[1.375rem]";

/** One direct channel: a caption, the value and where it leads. */
function ChannelRow({
  label,
  value,
  href,
  newTabLabel,
}: {
  label: string;
  value: string;
  href: string;
  /** Set for links that open a new tab; read by screen readers. */
  newTabLabel?: string;
}) {
  return (
    <li className="border-b border-[var(--border)]">
      <a
        href={href}
        target={newTabLabel ? "_blank" : undefined}
        rel={newTabLabel ? "noopener noreferrer" : undefined}
        className="group flex items-center justify-between gap-4 py-4"
      >
        <span>
          <span className="label block text-[var(--text-muted)]">{label}</span>
          <span className="ui mt-1 block break-all text-base text-[var(--text)]">{value}</span>
          {newTabLabel ? <span className="sr-only"> ({newTabLabel})</span> : null}
        </span>
        <ArrowUpRight
          aria-hidden
          className="h-4 w-4 shrink-0 text-[var(--text-soft)] transition-colors duration-150 group-hover:text-[var(--accent)]"
        />
      </a>
    </li>
  );
}

/** Email, phone and WhatsApp as ruled rows. */
function ContactChannels() {
  const { t, language } = useLanguage();
  return (
    <ul aria-label={t.contact.channels} className="border-t border-[var(--border)]">
      <ChannelRow label="Email" value={SITE.email} href={`mailto:${SITE.email}`} />
      <ChannelRow
        label={t.common.phone}
        value={SITE.phoneDisplay}
        href={`tel:${SITE.phoneE164}`}
      />
      <ChannelRow
        label="WhatsApp"
        value={t.contact.whatsappRow}
        href={buildWhatsAppUrl(EMPTY_CONTACT_FORM, language)}
        newTabLabel={t.common.newTab}
      />
    </ul>
  );
}

/**
 * Contact block used at the end of the home page and as the body of
 * /contatti: the caller's introduction, the form and the direct channels.
 * On wide screens the introduction and the channels share the left column;
 * on small screens the form comes right after the introduction.
 */
export function ContactSection({
  intro,
  channelsHeading,
}: {
  intro: ReactNode;
  /** Small heading above the direct channels, for pages that need one. */
  channelsHeading?: string;
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-x-20 gap-y-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:grid-rows-[auto_1fr]">
      <div>{intro}</div>
      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <ContactForm />
      </div>
      <div>
        {channelsHeading ? <h2 className={SUBHEADING_CLASS}>{channelsHeading}</h2> : null}
        <ContactChannels />
      </div>
    </div>
  );
}
