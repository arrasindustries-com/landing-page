/**
 * Pure helpers of the donation forms: amount parsing, the PayPal link and
 * the network definitions read from site.json. Nothing here touches the
 * browser, so every function can be unit tested as it is.
 */
import { SITE, type DonationNetwork } from "@/config/site";
import type { Language } from "@/lib/translations";

export type { DonationNetwork };

/** Networks offered in the wallet form, in display order. */
export const DONATION_NETWORKS: readonly DonationNetwork[] = SITE.donations.networks;

/** Longest amount a donor may type; also the maxLength of the fields. */
export const AMOUNT_MAX_LENGTH = 24;

const WEI_DECIMALS = 18;
const DECIMAL_PATTERN = /^\d+(\.\d+)?$/;
const PAYPAL_ME_HOST = "paypal.me";
const PAYPAL_HOST = "paypal.com";

/**
 * Trims the text and turns a decimal comma into a point. Returns null when
 * the result is not a plain non-negative decimal number.
 */
function cleanDecimal(value: string): string | null {
  const clean = value.trim().replace(",", ".");
  return DECIMAL_PATTERN.test(clean) ? clean : null;
}

/**
 * Converts an amount in the network's coin ("0.05" or "0,05") to wei.
 * Returns null for anything that is not a positive number with at most 18
 * decimals, so a caller never sends a zero or malformed value.
 */
export function parseEther(value: string): bigint | null {
  const clean = cleanDecimal(value);
  if (!clean) return null;
  const [whole = "", fraction = ""] = clean.split(".");
  if (fraction.length > WEI_DECIMALS) return null;
  const wei =
    BigInt(whole) * 10n ** BigInt(WEI_DECIMALS) + BigInt(fraction.padEnd(WEI_DECIMALS, "0"));
  return wei > 0n ? wei : null;
}

/** Decimals of a currency amount. */
const CURRENCY_DECIMALS = 2;

/**
 * Normalises a currency amount to two decimals ("10" gives "10.00", "2,5"
 * gives "2.50"). The text is never rounded or converted to a float, so the
 * amount sent is the amount typed. Returns null when the text is not a
 * number, has more than two decimals, is zero or exceeds `max`.
 *
 * @param max Largest amount accepted, in whole units of the currency.
 */
export function normalizeAmount(
  value: string,
  max: number = SITE.donations.paypalMaxAmount,
): string | null {
  const clean = cleanDecimal(value);
  if (!clean) return null;
  const [whole = "", fraction = ""] = clean.split(".");
  if (fraction.length > CURRENCY_DECIMALS) return null;
  const units = whole.replace(/^0+(?=\d)/, "");
  // Longer than the limit means larger: checked on the text, before any
  // conversion that could lose digits.
  if (units.length > String(max).length) return null;
  const amount = `${units}.${fraction.padEnd(CURRENCY_DECIMALS, "0")}`;
  const numeric = Number(amount);
  return numeric > 0 && numeric <= max ? amount : null;
}

/**
 * Writes an amount stored with a decimal point the way the language reads
 * it: Italian uses a comma.
 */
export function formatAmount(value: string, language: Language): string {
  return language === "it" ? value.replace(".", ",") : value;
}

function isHost(hostname: string, domain: string): boolean {
  return hostname === domain || hostname.endsWith(`.${domain}`);
}

/**
 * Builds the PayPal link for a donation.
 *
 * @param baseUrl  PayPal.me page or paypal.com donation link from the config.
 * @param amount   Amount already normalised by {@link normalizeAmount}.
 * @param currency ISO 4217 code, for example "EUR".
 * @returns The link, or null when the base is not an https PayPal address.
 */
export function buildPayPalUrl(baseUrl: string, amount: string, currency: string): string | null {
  let url: URL;
  try {
    url = new URL(baseUrl);
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;
  const hostname = url.hostname.toLowerCase();

  if (isHost(hostname, PAYPAL_ME_HOST)) {
    // PayPal.me takes amount and currency as one path segment: /name/10.00EUR.
    const path = url.pathname.replace(/\/+$/, "");
    return `${url.origin}${path}/${amount}${currency}`;
  }
  if (isHost(hostname, PAYPAL_HOST)) {
    if (!url.searchParams.has("amount")) url.searchParams.set("amount", amount);
    if (!url.searchParams.has("currency_code")) url.searchParams.set("currency_code", currency);
    return url.toString();
  }
  return null;
}

/** Network the wallet form starts on: the first one in the config. */
export function defaultNetwork(): DonationNetwork {
  const [first] = DONATION_NETWORKS;
  if (!first) throw new Error("site.json: donations.networks is empty");
  return first;
}

/** Network with the given id, or the default one. */
export function findNetwork(id: string): DonationNetwork {
  return DONATION_NETWORKS.find((network) => network.id === id) ?? defaultNetwork();
}

/**
 * True when two hexadecimal chain ids name the same chain. Wallets differ in
 * letter case and leading zeros, so the comparison is numeric.
 */
export function isSameChain(a: string, b: string): boolean {
  const first = Number.parseInt(a, 16);
  const second = Number.parseInt(b, 16);
  return Number.isInteger(first) && first === second;
}

/** Parameter object of wallet_addEthereumChain (EIP-3085) for a network. */
export function toAddChainParams(
  network: DonationNetwork,
): Pick<
  DonationNetwork,
  "chainId" | "chainName" | "rpcUrls" | "nativeCurrency" | "blockExplorerUrls"
> {
  const { chainId, chainName, rpcUrls, nativeCurrency, blockExplorerUrls } = network;
  return { chainId, chainName, rpcUrls, nativeCurrency, blockExplorerUrls };
}

/** Amount in wei as the 0x-prefixed hexadecimal string a transaction expects. */
export function toHexValue(wei: bigint): string {
  return `0x${wei.toString(16)}`;
}

/**
 * Link that opens a page inside the wallet app's browser on a phone.
 *
 * @param base    Deep-link prefix from the config.
 * @param pageUrl Address of the current page.
 */
export function buildWalletDeepLink(base: string, pageUrl: string): string {
  return `${base}${pageUrl.replace(/^https?:\/\//, "")}`;
}
