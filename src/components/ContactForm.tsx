import { useState, type FormEvent } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/Button/Button";
import { InputLike } from "@/components/Input/InputLike";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  CONTACT_LIMITS,
  EMPTY_CONTACT_FORM,
  missingContactFields,
  type ContactForm as ContactFormValues,
  type RequiredContactField,
} from "@/lib/contact";
import { openInNewTab } from "@/lib/openTab";
import { createRepeatGuard } from "@/lib/retry";

/** Value of the submit button that sends by email; the other one is WhatsApp. */
const EMAIL_CHANNEL = "email";

/**
 * Contact form with two ways to send: WhatsApp (also on Enter) and email.
 * Nothing is posted from the site: both open the visitor's own app with the
 * message already written.
 */
export function ContactForm() {
  const { t, language } = useLanguage();
  const [values, setValues] = useState<ContactFormValues>(EMPTY_CONTACT_FORM);
  const [invalid, setInvalid] = useState<RequiredContactField[]>([]);
  // A double click must not open two tabs.
  const [acceptSubmit] = useState(() => createRepeatGuard());

  const setField = (field: keyof ContactFormValues, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    setInvalid((previous) => previous.filter((name) => name !== field));
  };

  const errorFor = (field: RequiredContactField) =>
    invalid.includes(field) ? t.contact.errors[field] : undefined;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const missing = missingContactFields(values);
    setInvalid(missing);
    const [firstMissing] = missing;
    if (firstMissing) {
      const first = event.currentTarget.elements.namedItem(firstMissing);
      if (first instanceof HTMLElement) first.focus();
      return;
    }
    if (!acceptSubmit()) return;

    const { nativeEvent } = event;
    const submitter = nativeEvent instanceof SubmitEvent ? nativeEvent.submitter : null;
    const byEmail = submitter instanceof HTMLButtonElement && submitter.value === EMAIL_CHANNEL;
    if (byEmail) {
      window.location.href = buildMailtoUrl(values, language);
      return;
    }
    // In-app browsers often block new windows: the current tab then goes to
    // the URL, so the typed text is not lost.
    const url = buildWhatsAppUrl(values, language);
    if (!openInNewTab(url)) window.location.href = url;
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="border border-[var(--border)] bg-[var(--surface-strong)] p-5 sm:p-6 md:p-9"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <InputLike
          label={t.contact.formLabels.name}
          name="name"
          autoComplete="name"
          maxLength={CONTACT_LIMITS.input}
          placeholder={t.contact.formPlaceholders.name}
          value={values.name}
          onChange={(value) => setField("name", value)}
        />
        <InputLike
          label={t.contact.formLabels.contact}
          name="contact"
          autoComplete="email"
          required
          requiredLabel={t.contact.required}
          maxLength={CONTACT_LIMITS.input}
          placeholder={t.contact.formPlaceholders.contact}
          value={values.contact}
          onChange={(value) => setField("contact", value)}
          error={errorFor("contact")}
        />
        <div className="md:col-span-2">
          <InputLike
            label={t.contact.formLabels.activity}
            name="activity"
            autoComplete="organization"
            maxLength={CONTACT_LIMITS.input}
            placeholder={t.contact.formPlaceholders.activity}
            value={values.activity}
            onChange={(value) => setField("activity", value)}
          />
        </div>
        <div className="md:col-span-2">
          <InputLike
            label={t.contact.formLabels.objective}
            name="objective"
            tall
            required
            requiredLabel={t.contact.required}
            maxLength={CONTACT_LIMITS.textarea}
            placeholder={t.contact.formPlaceholders.objective}
            value={values.objective}
            onChange={(value) => setField("objective", value)}
            error={errorFor("objective")}
          />
        </div>
      </div>

      <div className="mt-8 border-t border-[var(--border)] pt-6">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" size="lg" className="w-full px-5 sm:w-auto sm:px-7">
            {t.contact.sendWhatsApp} <ArrowRight aria-hidden className="h-4 w-4" />
          </Button>
          <Button
            type="submit"
            value={EMAIL_CHANNEL}
            variant="outline"
            size="lg"
            className="w-full px-5 sm:w-auto sm:px-7"
          >
            <Mail aria-hidden className="h-4 w-4" />
            {t.contact.sendEmail}
          </Button>
        </div>
        <p className="label mt-5 max-w-[60ch] font-normal leading-relaxed text-[var(--text-muted)]">
          {t.contact.helper}
        </p>
      </div>
    </form>
  );
}
