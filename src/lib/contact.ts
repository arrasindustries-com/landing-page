/**
 * Pure builders for the contact form: validation, the prefilled message and
 * the two URLs that carry it (WhatsApp and email). No browser access here,
 * so every function can be unit tested.
 */
import { SITE } from "@/config/site";
import type { Language } from "@/lib/translations";

/** Values typed in the contact form. */
export interface ContactForm {
  name: string;
  activity: string;
  contact: string;
  objective: string;
}

/** Fields the form refuses to send empty. */
export type RequiredContactField = "contact" | "objective";

/** Length limits enforced by the fields. */
export const CONTACT_LIMITS = { input: 120, textarea: 1500 } as const;

export const EMPTY_CONTACT_FORM: ContactForm = {
  name: "",
  activity: "",
  contact: "",
  objective: "",
};

const MESSAGE_COPY = {
  it: {
    greeting: "Buongiorno,",
    info: "Buongiorno, vorrei informazioni sui vostri servizi.",
    call: "Buongiorno, vorrei una call gratuita.",
    name: "Nome",
    activity: "Azienda o settore",
    contact: "Contatto",
    subject: "Richiesta dal sito",
    subjectFrom: "Richiesta da",
  },
  en: {
    greeting: "Hello,",
    info: "Hello, I would like some information about your services.",
    call: "Hello, I would like to arrange a free call.",
    name: "Name",
    activity: "Company or sector",
    contact: "Contact",
    subject: "Enquiry from the website",
    subjectFrom: "Enquiry from",
  },
} as const;

/** Returns the required fields that are empty, in form order. */
export function missingContactFields(form: ContactForm): RequiredContactField[] {
  const required: RequiredContactField[] = ["contact", "objective"];
  return required.filter((field) => form[field].trim().length === 0);
}

/**
 * Text of the message the visitor will send. An empty form gives a one-line
 * request for information; otherwise the visitor's own words, or a request
 * for a call when none were written, followed by the details provided.
 */
export function buildContactMessage(form: ContactForm, language: Language): string {
  const copy = MESSAGE_COPY[language];
  const objective = form.objective.trim();
  const details = [
    { label: copy.name, value: form.name.trim() },
    { label: copy.activity, value: form.activity.trim() },
    { label: copy.contact, value: form.contact.trim() },
  ]
    .filter(({ value }) => value.length > 0)
    .map(({ label, value }) => `${label}: ${value}`);

  if (!objective && details.length === 0) return copy.info;

  const opening = objective ? `${copy.greeting}\n${objective}` : copy.call;
  return details.length > 0 ? `${opening}\n\n${details.join("\n")}` : opening;
}

/** wa.me link that opens a chat with the studio, the message already typed. */
export function buildWhatsAppUrl(form: ContactForm, language: Language): string {
  const text = encodeURIComponent(buildContactMessage(form, language));
  return `https://wa.me/${SITE.whatsappNumber}?text=${text}`;
}

/** mailto link to the studio's address with subject and body filled in. */
export function buildMailtoUrl(form: ContactForm, language: Language): string {
  const copy = MESSAGE_COPY[language];
  const name = form.name.trim();
  const subject = name ? `${copy.subjectFrom} ${name}` : copy.subject;
  const body = buildContactMessage(form, language);
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
