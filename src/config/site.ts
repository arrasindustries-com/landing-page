/**
 * Single source for site-wide data: origin, contact details, Open Graph
 * defaults and donation addresses.
 *
 * The values live in site.json so that scripts/smoke.mjs can read them
 * without a TypeScript loader.
 */
import raw from "./site.json";

export interface DonationWallet {
  label: string;
  address: string;
}

/**
 * EVM network offered in the wallet donation form. The fields after `label`
 * are the ones wallet_addEthereumChain expects (EIP-3085).
 */
export interface DonationNetwork {
  /** Stable key used by the form. */
  id: string;
  /** Name shown in the network list. */
  label: string;
  /** Chain id as a 0x-prefixed hexadecimal string. */
  chainId: string;
  chainName: string;
  rpcUrls: string[];
  nativeCurrency: { name: string; symbol: string; decimals: number };
  blockExplorerUrls: string[];
}

/**
 * Legal and profile data shown in the footer. Every field is optional: a
 * null value is simply not rendered, so nothing is shown until the owner
 * supplies it.
 */
export interface LegalInfo {
  /** Registered company name, when it differs from the brand name. */
  legalName: string | null;
  /** VAT number (partita IVA), digits only. */
  vatNumber: string | null;
  /** Registered office, as one line. */
  registeredOffice: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
}

export interface SiteConfig {
  origin: string;
  name: string;
  email: string;
  /** Phone as shown on the page, with spaces. */
  phoneDisplay: string;
  /** Same phone in E.164 form, for tel: links and structured data. */
  phoneE164: string;
  /** Fixed fields of the schema.org ContactPoint; email and phone come from above. */
  contactPoint: {
    contactType: string;
    areaServed: string;
    availableLanguage: string[];
  };
  /** International number without "+" or spaces, as wa.me expects it. */
  whatsappNumber: string;
  legal: LegalInfo;
  /** Typeface families named in the footer title block. */
  typefaces: string[];
  /** Square logo for structured data. */
  logoPath: string;
  /** Wordmark for a light and for a dark ground. */
  logos: { light: string; dark: string };
  /** Folder under public/ of the sharing cards written by scripts/og-cards.mjs. */
  ogImageDir: string;
  ogImageWidth: number;
  ogImageHeight: number;
  donations: {
    /** Used only when VITE_PAYPAL_DONATION_URL is not set. */
    paypalFallbackUrl: string;
    /** ISO 4217 code of the currency PayPal donations are made in. */
    paypalCurrency: string;
    /** Largest PayPal donation the form accepts, in whole units of the currency. */
    paypalMaxAmount: number;
    /** Amounts the two forms start with, written with a decimal point. */
    defaultAmounts: { paypal: string; wallet: string };
    /** Prefix of the link that opens the page in the wallet app on a phone. */
    walletDeepLinkBase: string;
    /** EVM address that receives wallet donations on every listed network. */
    evmAddress: string;
    /** Networks offered in the wallet form; the first one is the default. */
    networks: DonationNetwork[];
    wallets: DonationWallet[];
  };
}

const config: SiteConfig = raw;

/**
 * Canonical origin without a trailing slash. VITE_SITE_URL overrides the
 * value in site.json (for example on a staging domain).
 */
export const SITE_ORIGIN: string = (import.meta.env.VITE_SITE_URL?.trim() || config.origin).replace(/\/+$/, "");

export const SITE: SiteConfig = config;

/** Host name of the canonical origin, for example "arrasindustries.com". */
export const SITE_HOST: string = new URL(config.origin).hostname;
