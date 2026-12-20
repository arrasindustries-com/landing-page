import { useLanguage } from "@/contexts/LanguageContext";
import { AnimatePresence, motion } from "framer-motion";
import { CircleDollarSign, Info, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/Button/Button";
import { SITE } from "@/config/site";

type Eip1193Provider = {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
};

type SelectOption = {
  label: string;
  value: string;
};

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (next: string) => void;
}) {
  return (
    <label className="block">
      <div className="mb-2 text-[13px] font-medium text-[var(--text-muted)]">
        {label}
      </div>
      <select
        className="support-select h-11 w-full border border-[var(--input-border)] bg-[var(--surface-strong)] px-3 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function SupportSection() {
  const { t, language } = useLanguage();
  const walletAddress = SITE.donations.evmAddress;
  const onchainAddresses = SITE.donations.wallets;
  const paypalDonationBase =
    (import.meta.env.VITE_PAYPAL_DONATION_URL as string | undefined)?.trim() ||
    SITE.donations.paypalFallbackUrl;
  const networks = [
    {
      label: "Ethereum Mainnet",
      value: "ethereum",
      chainId: "0x1",
      chainName: "Ethereum Mainnet",
      rpcUrls: ["https://ethereum-rpc.publicnode.com", "https://eth.drpc.org"],
      nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
      blockExplorerUrls: ["https://etherscan.io"],
    },
    {
      label: "Optimism",
      value: "optimism",
      chainId: "0xa",
      chainName: "Optimism",
      rpcUrls: ["https://mainnet.optimism.io"],
      nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
      blockExplorerUrls: ["https://optimistic.etherscan.io"],
    },
    {
      label: "Base",
      value: "base",
      chainId: "0x2105",
      chainName: "Base",
      rpcUrls: ["https://mainnet.base.org"],
      nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
      blockExplorerUrls: ["https://basescan.org"],
    },
    {
      label: "Arbitrum One",
      value: "arbitrum",
      chainId: "0xa4b1",
      chainName: "Arbitrum One",
      rpcUrls: ["https://arb1.arbitrum.io/rpc"],
      nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
      blockExplorerUrls: ["https://arbiscan.io"],
    },
    {
      label: "Polygon",
      value: "polygon",
      chainId: "0x89",
      chainName: "Polygon Mainnet",
      rpcUrls: ["https://polygon.drpc.org", "https://polygon-bor-rpc.publicnode.com"],
      nativeCurrency: { name: "POL", symbol: "POL", decimals: 18 },
      blockExplorerUrls: ["https://polygonscan.com"],
    },
  ];
  // PayPal amounts are in EUR, wallet amounts in the network's native coin,
  // so each method keeps its own value.
  const [paypalAmount, setPaypalAmount] = useState("10");
  const [walletAmount, setWalletAmount] = useState("0.05");
  const [network, setNetwork] = useState(networks[0].value);
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [donationMethod, setDonationMethod] = useState<"metamask" | "paypal">(
    "paypal",
  );
  const [showTransparencyCard, setShowTransparencyCard] = useState(false);
  const statusTimeoutRef = useRef<number | undefined>(undefined);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const dialogTitleId = useId();

  useEffect(() => () => window.clearTimeout(statusTimeoutRef.current), []);

  // Transparency dialog: focus the close button on open, keep Tab inside,
  // close on Escape, lock page scroll and give focus back to the opener.
  useEffect(() => {
    if (!showTransparencyCard) return;
    const opener = openerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowTransparencyCard(false);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, [showTransparencyCard]);

  const selectedNetwork =
    networks.find((entry) => entry.value === network) ?? networks[0];

  const ensureNetwork = async () => {
    const eth = (window as unknown as { ethereum?: Eip1193Provider }).ethereum;
    if (!eth) return false;
    try {
      await eth.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: selectedNetwork.chainId }],
      });
      return true;
    } catch (error: unknown) {
      // MetaMask Mobile nests the code in data.originalError.
      const err = error as {
        code?: number;
        data?: { originalError?: { code?: number } };
      };
      const unknownChain =
        err.code === 4902 || err.data?.originalError?.code === 4902;
      if (unknownChain) {
        try {
          await eth.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: selectedNetwork.chainId,
                chainName: selectedNetwork.chainName,
                rpcUrls: selectedNetwork.rpcUrls,
                nativeCurrency: selectedNetwork.nativeCurrency,
                blockExplorerUrls: selectedNetwork.blockExplorerUrls,
              },
            ],
          });
          return true;
        } catch {
          setStatus(t.support.errors.networkAdd);
          return false;
        }
      }
      setStatus(t.support.errors.networkSwitch);
      return false;
    }
  };

  /** Chain ids are hex strings whose case and leading zeros vary by wallet. */
  const isSameChain = (a: string, b: string) => {
    try {
      return BigInt(a) === BigInt(b);
    } catch {
      return false;
    }
  };

  const parseEther = (value: string) => {
    const clean = value.replace(",", ".").trim();
    if (!clean) return null;
    if (!/^\d+(\.\d+)?$/.test(clean)) return null;
    const [whole, fraction = ""] = clean.split(".");
    if (fraction.length > 18) return null;
    const padded = (fraction + "0".repeat(18)).slice(0, 18);
    return BigInt(whole) * 10n ** 18n + BigInt(padded);
  };

  const normalizeAmount = (value: string) => {
    const clean = value.replace(",", ".").trim();
    if (!/^\d+(\.\d+)?$/.test(clean)) return null;
    const parsed = Number.parseFloat(clean);
    if (!Number.isFinite(parsed)) return null;
    // Validate the rounded value: 0.001 would otherwise be sent as 0.00.
    const rounded = parsed.toFixed(2);
    if (Number(rounded) <= 0) return null;
    return rounded;
  };

  const isMobile = () =>
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  const handleMetaMask = async () => {
    const eth = (window as unknown as { ethereum?: Eip1193Provider }).ethereum;
    if (!eth) {
      if (isMobile()) {
        const dappUrl = window.location.href.replace(/^https?:\/\//, "");
        window.location.href = `https://metamask.app.link/dapp/${dappUrl}`;
        return;
      }
      setStatus(t.support.errors.noMetaMask);
      return;
    }
    const wei = parseEther(walletAmount);
    if (!wei || wei <= 0) {
      setStatus(t.support.errors.invalidAmount);
      return;
    }

    setBusy(true);
    try {
      const canProceed = await ensureNetwork();
      if (!canProceed) return;

      const accounts = (await eth.request({
        method: "eth_requestAccounts",
      })) as string[];
      const from = accounts[0];
      if (!from) throw new Error("No account");

      // A wallet can accept the switch request and still stay on another
      // network, so the active chain is read back before any money moves.
      const activeChain = (await eth.request({ method: "eth_chainId" })) as string;
      if (!isSameChain(activeChain, selectedNetwork.chainId)) {
        setStatus(t.support.errors.networkMismatch);
        return;
      }

      await eth.request({
        method: "eth_sendTransaction",
        params: [
          {
            from,
            to: walletAddress,
            value: `0x${wei.toString(16)}`,
          },
        ],
      });
      setStatus(t.support.errors.txSent);
    } catch {
      setStatus(t.support.errors.txFailed);
    } finally {
      setBusy(false);
    }
  };

  const handlePayPal = () => {
    const normalizedAmount = normalizeAmount(paypalAmount);
    if (!normalizedAmount) {
      setStatus(t.support.errors.invalidAmount);
      return;
    }
    if (!paypalDonationBase) {
      setStatus(t.support.errors.paypalConfig);
      return;
    }

    let targetUrl = paypalDonationBase;
    try {
      const url = new URL(paypalDonationBase);
      const hostname = url.hostname.toLowerCase();
      const isPayPalHost =
        hostname === "paypal.com" ||
        hostname.endsWith(".paypal.com") ||
        hostname === "paypal.me" ||
        hostname.endsWith(".paypal.me");

      if (!isPayPalHost) {
        setStatus(t.support.errors.paypalConfig);
        return;
      }

      if (hostname === "paypal.me" || hostname.endsWith(".paypal.me")) {
        // PayPal.me takes the amount and currency as a path segment, e.g. /10EUR.
        targetUrl = `${url.toString().replace(/\/+$/, "")}/${normalizedAmount}EUR`;
      } else {
        if (!url.searchParams.has("amount")) {
          url.searchParams.set("amount", normalizedAmount);
        }
        if (!url.searchParams.has("currency_code")) {
          url.searchParams.set("currency_code", "EUR");
        }
        targetUrl = url.toString();
      }
    } catch {
      setStatus(t.support.errors.paypalConfig);
      return;
    }

    // With the "noopener" feature window.open always returns null, so a
    // blocked popup could not be told apart from an opened one. Open without
    // it and cut the opener link by hand.
    const win = window.open(targetUrl, "_blank");
    if (!win) {
      setStatus(t.support.errors.paypalBlocked);
      return;
    }
    win.opener = null;
    setStatus(t.support.errors.paypalRedirect);
    window.clearTimeout(statusTimeoutRef.current);
    statusTimeoutRef.current = window.setTimeout(() => setStatus(null), 4000);
  };

  return (
    <section id="supporto" className="mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-20"
      >
        <div className="lg:pr-8">
          <h2 className="max-w-xl text-[2rem] leading-[1.12] md:text-[2.6rem] md:leading-[1.1]">
            {t.support.title}
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-7 text-[var(--text-muted)]">
            {t.support.subtitle}
          </p>

          <div className="mt-8 border-t border-[var(--border)]">
            <div className="border-b border-[var(--border)] py-5">
              <div className="text-[15px] font-semibold text-[var(--text)]">
                {language === "it" ? "Dove vanno i fondi" : "Where funds go"}
              </div>
              <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                {language === "it"
                  ? "Coprono i costi che la ricerca non copre da sola: server per le demo pubbliche, commissioni di rete per i test on-chain e strumenti di sviluppo."
                  : "They cover costs that research does not cover on its own: servers for public demos, network fees for on-chain tests and development tools."}
              </p>
            </div>
            <div className="border-b border-[var(--border)] py-5">
              <div className="text-[15px] font-semibold text-[var(--text)]">
                {t.support.transparency}
              </div>
              <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                {t.support.transparencyDesc}
              </p>
              <button
                ref={openerRef}
                type="button"
                aria-haspopup="dialog"
                onClick={() => setShowTransparencyCard(true)}
                className="-mb-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--text)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--accent-bright)]"
              >
                <Info className="h-4 w-4" />
                {language === "it" ? "Elenco degli indirizzi" : "View addresses"}
              </button>
            </div>
          </div>
        </div>

        <div className="border border-[var(--border)] bg-[var(--surface-strong)] p-5 shadow-[var(--shadow)] md:p-8">
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              aria-pressed={donationMethod === "paypal"}
              onClick={() => {
                setDonationMethod("paypal");
                setStatus(null);
              }}
              className={[
                "flex items-center gap-3 border px-4 py-3 text-left transition-colors",
                donationMethod === "paypal"
                  ? "border-[var(--accent-bright)] bg-[var(--accent-soft)]"
                  : "border-[var(--border)] bg-transparent hover:border-[var(--border-strong)]",
              ].join(" ")}
            >
              <img
                src="/paypal.png"
                alt="PayPal"
                className="h-5 w-auto shrink-0 object-contain"
              />
              <div className="min-w-0">
                <div className="text-sm font-medium text-[var(--text)]">
                  PayPal
                </div>
                <div className="mt-1 text-xs text-[var(--text-soft)]">
                  {language === "it" ? "Pagamento diretto" : "Direct payment"}
                </div>
              </div>
            </button>

            <button
              type="button"
              aria-pressed={donationMethod === "metamask"}
              onClick={() => {
                setDonationMethod("metamask");
                setStatus(null);
              }}
              className={[
                "flex items-center gap-3 border px-4 py-3 text-left transition-colors",
                donationMethod === "metamask"
                  ? "border-[var(--accent-bright)] bg-[var(--accent-soft)]"
                  : "border-[var(--border)] bg-transparent hover:border-[var(--border-strong)]",
              ].join(" ")}
            >
              <img
                src="/metamask.png"
                alt="MetaMask"
                className="h-5 w-auto shrink-0 object-contain"
              />
              <div className="min-w-0">
                <div className="text-sm font-medium text-[var(--text)]">
                  MetaMask
                </div>
                <div className="mt-1 text-xs text-[var(--text-soft)]">
                  {language === "it" ? "Wallet EVM" : "EVM wallet"}
                </div>
              </div>
            </button>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {donationMethod === "paypal" ? (
              <motion.div
                key="paypal-panel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="pt-5"
              >
                <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                  <label className="block">
                    <div className="mb-2 text-[13px] font-medium text-[var(--text-muted)]">
                      {t.support.amount}
                    </div>
                    <input
                      value={paypalAmount}
                      onChange={(event) => setPaypalAmount(event.target.value)}
                      inputMode="decimal"
                      autoComplete="off"
                      placeholder="10.00"
                      className="h-11 w-full border border-[var(--input-border)] bg-[var(--page-bg)] px-3 text-[15px] text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={handlePayPal}
                    className="inline-flex h-11 items-center justify-center gap-2 bg-[var(--button-bg)] px-5 text-[15px] font-medium text-[var(--button-text)] transition hover:bg-[var(--button-hover)]"
                  >
                    <CircleDollarSign className="h-4 w-4" />
                    {t.support.sendPayPal}
                  </button>
                </div>

                <div className="mt-4 text-sm text-[var(--text-soft)]">
                  {t.support.paypalCurrency}
                </div>

              </motion.div>
            ) : (
              <motion.div
                key="metamask-panel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="pt-5"
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block">
                    <div className="mb-2 text-[13px] font-medium text-[var(--text-muted)]">
                      {t.support.amount} ({selectedNetwork.nativeCurrency.symbol})
                    </div>
                    <input
                      value={walletAmount}
                      onChange={(event) => setWalletAmount(event.target.value)}
                      inputMode="decimal"
                      autoComplete="off"
                      placeholder="0.05"
                      className="h-11 w-full border border-[var(--input-border)] bg-[var(--page-bg)] px-3 text-[15px] text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
                    />
                  </label>

                  <SelectField
                    label={t.support.network}
                    value={network}
                    options={networks}
                    onChange={setNetwork}
                  />
                </div>

                <div className="mt-5 flex flex-col gap-3">
                  <div className="text-sm leading-6 text-[var(--text-muted)]">
                    {t.support.selectedNetwork}: {selectedNetwork.label}
                  </div>
                  <Button onClick={handleMetaMask} disabled={busy} className="w-full">
                    {busy
                      ? language === "it"
                        ? "Invio..."
                        : "Sending..."
                      : t.support.sendMetaMask}
                  </Button>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

          {/* One persistent live region for both methods, so screen readers
              announce errors and progress (WCAG 4.1.3). */}
          <div role="status" aria-live="polite">
            {status ? (
              <div className="mt-4 border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm leading-6 text-[var(--text-muted)]">
                {status}
              </div>
            ) : null}
          </div>
        </div>
      </motion.div>

      {createPortal(
        <AnimatePresence>
          {showTransparencyCard ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] flex items-center justify-center bg-[rgba(26,32,44,0.55)] p-4"
              onClick={() => setShowTransparencyCard(false)}
            >
              <motion.div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={dialogTitleId}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="relative max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto overscroll-contain border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow)] md:p-7"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setShowTransparencyCard(false)}
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center border border-[var(--border)] bg-[var(--surface-strong)] text-[var(--text-muted)] transition hover:text-[var(--text)]"
                  aria-label={language === "it" ? "Chiudi l'elenco degli indirizzi" : "Close address list"}
                >
                  <X className="h-4 w-4" />
                </button>

                <h3 id={dialogTitleId} className="pr-12 text-3xl text-[var(--text)]">
                  {t.support.destinationWallet}
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--text-muted)]">
                  {t.support.transparencyDesc}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {onchainAddresses.map((entry) => (
                    <div
                      key={`${entry.label}-${entry.address}`}
                      className="border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-4"
                    >
                      <div className="text-[13px] font-semibold text-[var(--accent)]">
                        {entry.label}
                      </div>
                      <div className="mt-2 break-all font-mono text-[13px] leading-6 text-[var(--text)]">
                        {entry.address}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
}
