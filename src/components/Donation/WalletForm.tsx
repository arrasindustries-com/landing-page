import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button/Button";
import { InputLike } from "@/components/Input/InputLike";
import { SITE } from "@/config/site";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  AMOUNT_MAX_LENGTH,
  buildWalletDeepLink,
  defaultNetwork,
  DONATION_NETWORKS,
  findNetwork,
  formatAmount,
  parseEther,
} from "@/lib/donations";
import type { Translations } from "@/lib/translations";
import { sendWalletDonation, type WalletDonationOutcome } from "@/lib/walletDonation";
import type { DonationStatus } from "./DonationStatus";
import { SelectField } from "./SelectField";

const AMOUNT_FIELD = "wallet-amount";
const { evmAddress, defaultAmounts, walletDeepLinkBase } = SITE.donations;
const NETWORK_OPTIONS = DONATION_NETWORKS.map(({ id, label }) => ({ value: id, label }));

function isPhone(): boolean {
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

/** Message for each way a wallet donation can end. */
function outcomeStatus(
  outcome: WalletDonationOutcome,
  errors: Translations["support"]["errors"],
): DonationStatus {
  switch (outcome) {
    case "sent":
      return { tone: "info", text: errors.txSent };
    case "cancelled":
      return { tone: "info", text: errors.txCancelled };
    case "switchCancelled":
      return { tone: "info", text: errors.networkSwitch };
    case "networkAddFailed":
      return { tone: "error", text: errors.networkAdd };
    case "walletBusy":
      return { tone: "info", text: errors.walletBusy };
    case "wrongNetwork":
      return { tone: "error", text: errors.wrongNetwork };
    case "failed":
      return { tone: "error", text: errors.txFailed };
  }
}

/**
 * Amount, network and the button that proposes the transfer to the donor's
 * wallet. Without a wallet a phone is sent to the wallet app; a computer
 * gets a message.
 */
export function WalletForm({
  onStatus,
  busy,
  onBusyChange,
}: {
  /** Receives the outcome of an attempt, or null to clear the message. */
  onStatus: (status: DonationStatus | null) => void;
  /** True while a request is open in the wallet; owned by the caller. */
  busy: boolean;
  onBusyChange: (busy: boolean) => void;
}) {
  const { t, language } = useLanguage();
  const [amount, setAmount] = useState(() => formatAmount(defaultAmounts.wallet, language));
  const [networkId, setNetworkId] = useState(() => defaultNetwork().id);
  const [invalid, setInvalid] = useState(false);
  const network = findNetwork(networkId);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const wei = parseEther(amount);
    if (wei === null) {
      setInvalid(true);
      onStatus(null);
      const field = event.currentTarget.elements.namedItem(AMOUNT_FIELD);
      if (field instanceof HTMLElement) field.focus();
      return;
    }
    // Wallet injected by a browser extension or by a wallet's own browser.
    const provider = window.ethereum;
    if (!provider) {
      if (isPhone()) {
        window.location.href = buildWalletDeepLink(walletDeepLinkBase, window.location.href);
        return;
      }
      onStatus({ tone: "error", text: t.support.errors.noMetaMask });
      return;
    }

    onBusyChange(true);
    onStatus(null);
    const outcome = await sendWalletDonation(provider, { network, to: evmAddress, wei });
    onStatus(outcomeStatus(outcome, t.support.errors));
    onBusyChange(false);
  };

  return (
    <form noValidate onSubmit={(event) => void handleSubmit(event)} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <InputLike
          label={`${t.support.amount} (${network.nativeCurrency.symbol})`}
          name={AMOUNT_FIELD}
          inputMode="decimal"
          autoComplete="off"
          maxLength={AMOUNT_MAX_LENGTH}
          placeholder={formatAmount(defaultAmounts.wallet, language)}
          value={amount}
          onChange={(value) => {
            setAmount(value);
            setInvalid(false);
          }}
          error={invalid ? t.support.errors.invalidAmount : undefined}
        />
        <SelectField
          label={t.support.network}
          name="wallet-network"
          value={networkId}
          options={NETWORK_OPTIONS}
          onChange={setNetworkId}
        />
      </div>
      <dl>
        <dt className="label text-[var(--text-muted)]">{t.support.recipient}</dt>
        <dd className="mt-1 break-all font-mono text-sm leading-6 text-[var(--text)]">
          {evmAddress}
        </dd>
      </dl>
      <div>
        <Button type="submit" disabled={busy} className="w-full">
          {busy ? t.support.sending : t.support.sendWallet}
        </Button>
        <p className="label mt-3 text-[var(--text-muted)]">{t.support.walletConfirm}</p>
      </div>
    </form>
  );
}
