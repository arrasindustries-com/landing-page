import { useState } from "react";
import { List } from "lucide-react";
import { AddressDialog } from "@/components/Donation/AddressDialog";
import { DonationStatusLine, type DonationStatus } from "@/components/Donation/DonationStatus";
import { MethodTile } from "@/components/Donation/MethodTile";
import { PayPalForm } from "@/components/Donation/PayPalForm";
import { WalletForm } from "@/components/Donation/WalletForm";
import { SectionRule } from "@/components/Ui";
import { SITE } from "@/config/site";
import { useLanguage } from "@/contexts/LanguageContext";

type DonationMethod = "paypal" | "wallet";

/** Small heading of a ruled note (h3 scale). */
const NOTE_HEADING_CLASS = "text-[1.125rem] md:text-[1.125rem]";

/**
 * The two donation methods behind one pair of toggle buttons, with a single
 * status message for both.
 */
function DonationWidget() {
  const { t } = useLanguage();
  const [method, setMethod] = useState<DonationMethod>("paypal");
  // A message belongs to the method that produced it and is shown only there.
  const [status, setStatus] = useState<{ method: DonationMethod; value: DonationStatus } | null>(
    null,
  );
  const [walletBusy, setWalletBusy] = useState(false);

  const reportFor = (source: DonationMethod) => (value: DonationStatus | null) =>
    setStatus(value ? { method: source, value } : null);

  return (
    <div className="border border-[var(--border)] bg-[var(--surface-strong)] p-5 sm:p-6 md:p-9">
      <div role="group" aria-label={t.support.methods} className="mb-6 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
        <MethodTile
          name="PayPal"
          note={t.support.paypalNote}
          logo="/paypal.png"
          selected={method === "paypal"}
          disabled={walletBusy}
          onSelect={() => setMethod("paypal")}
        />
        <MethodTile
          name="MetaMask"
          note={t.support.walletNote}
          logo="/metamask.png"
          selected={method === "wallet"}
          disabled={walletBusy}
          onSelect={() => setMethod("wallet")}
        />
      </div>

      {/* Both forms stay mounted, so typed values and a pending request survive a switch. */}
      <div hidden={method !== "paypal"}>
        <PayPalForm onStatus={reportFor("paypal")} />
      </div>
      <div hidden={method !== "wallet"}>
        <WalletForm
          onStatus={reportFor("wallet")}
          busy={walletBusy}
          onBusyChange={setWalletBusy}
        />
      </div>
      <DonationStatusLine status={status?.method === method ? status.value : null} />
    </div>
  );
}

/**
 * "How to donate" section of the support page: where the money goes and the
 * public addresses on the left, the donation forms on the right.
 */
export function SupportSection() {
  const { t } = useLanguage();
  const [addressesOpen, setAddressesOpen] = useState(false);

  return (
    <section
      id="supporto"
      aria-labelledby="supporto-title"
      className="mx-auto max-w-7xl px-4 pb-24 pt-24 md:px-6 md:pb-32 md:pt-32"
    >
      <SectionRule />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-x-20 gap-y-10 pt-8 md:pt-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>
          <h2 id="supporto-title">{t.support.title}</h2>
          <div className="mt-8 border-t border-[var(--border)]">
            <div className="border-b border-[var(--border)] py-5">
              <h3 className={NOTE_HEADING_CLASS}>{t.support.funds}</h3>
              <p className="body-sm mt-2 text-[var(--text-muted)]">{t.support.fundsDesc}</p>
            </div>
            <div className="border-b border-[var(--border)] pb-2 pt-5">
              <h3 className={NOTE_HEADING_CLASS}>{t.support.transparency}</h3>
              <p className="body-sm mt-2 text-[var(--text-muted)]">{t.support.transparencyDesc}</p>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => setAddressesOpen(true)}
                className="ui group mt-1 inline-flex min-h-11 items-center gap-2 text-[var(--text)]"
              >
                <List aria-hidden className="h-4 w-4 text-[var(--text-muted)]" />
                <span className="underline decoration-[var(--border)] decoration-1 underline-offset-[6px] transition-colors duration-150 group-hover:decoration-[var(--accent-bright)]">
                  {t.support.viewAddresses}
                </span>
              </button>
            </div>
          </div>
        </div>

        <DonationWidget />
      </div>

      <AddressDialog
        open={addressesOpen}
        onClose={() => setAddressesOpen(false)}
        title={t.support.destinationWallet}
        description={t.support.transparencyDesc}
        closeLabel={t.support.closeAddresses}
        wallets={SITE.donations.wallets}
      />
    </section>
  );
}
