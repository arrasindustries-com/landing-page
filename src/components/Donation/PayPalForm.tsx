import { useState, type FormEvent } from "react";
import { openInNewTab } from "@/lib/openTab";
import { createRepeatGuard } from "@/lib/retry";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/Button/Button";
import { InputLike } from "@/components/Input/InputLike";
import { SITE } from "@/config/site";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  AMOUNT_MAX_LENGTH,
  buildPayPalUrl,
  formatAmount,
  normalizeAmount,
} from "@/lib/donations";
import type { DonationStatus } from "./DonationStatus";

const AMOUNT_FIELD = "paypal-amount";
const { paypalCurrency, paypalFallbackUrl, defaultAmounts } = SITE.donations;

/** PayPal page from the environment, or the one in site.json. */
const PAYPAL_BASE_URL = import.meta.env.VITE_PAYPAL_DONATION_URL?.trim() || paypalFallbackUrl;

/** Amount in euros and the button that opens PayPal with it. */
export function PayPalForm({
  onStatus,
}: {
  /** Receives the outcome of an attempt, or null to clear the message. */
  onStatus: (status: DonationStatus | null) => void;
}) {
  const { t, language } = useLanguage();
  const [amount, setAmount] = useState(() => formatAmount(defaultAmounts.paypal, language));
  const [invalid, setInvalid] = useState(false);
  // A double click must not open PayPal twice.
  const [acceptSubmit] = useState(() => createRepeatGuard());

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = normalizeAmount(amount);
    if (!normalized) {
      setInvalid(true);
      onStatus(null);
      const field = event.currentTarget.elements.namedItem(AMOUNT_FIELD);
      if (field instanceof HTMLElement) field.focus();
      return;
    }
    // After validation: a corrected amount sent right after a refused one
    // must go through.
    if (!acceptSubmit()) return;
    const url = buildPayPalUrl(PAYPAL_BASE_URL, normalized, paypalCurrency);
    if (!url) {
      onStatus({ tone: "error", text: t.support.errors.paypalConfig });
      return;
    }
    onStatus(
      openInNewTab(url)
        ? { tone: "info", text: t.support.errors.paypalRedirect }
        : { tone: "error", text: t.support.errors.paypalBlocked },
    );
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-5">
      <InputLike
        label={`${t.support.amount} (${paypalCurrency})`}
        name={AMOUNT_FIELD}
        inputMode="decimal"
        autoComplete="off"
        maxLength={AMOUNT_MAX_LENGTH}
        placeholder={formatAmount(normalizeAmount(defaultAmounts.paypal) ?? "", language)}
        value={amount}
        onChange={(value) => {
          setAmount(value);
          setInvalid(false);
        }}
        error={invalid ? t.support.errors.invalidAmount : undefined}
      />
      <div>
        <Button type="submit" className="w-full">
          {t.support.sendPayPal}
          <ArrowUpRight aria-hidden className="h-4 w-4" />
        </Button>
        <p className="label mt-3 text-[var(--text-muted)]">{t.support.paypalNewTab}</p>
      </div>
    </form>
  );
}
