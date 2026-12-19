/**
 * Single source for site-wide data: origin, contact details, navigation for
 * structured data, Open Graph defaults and donation addresses.
 *
 * The values live in site.json so that scripts/prerender-meta.mjs (plain
 * Node, no TypeScript) reads exactly the same data at build time.
 */
import raw from "./site.json";

export interface NavigationEntry {
  /** Label used in structured data (Italian, the primary SEO language). */
  name: string;
  /** Route path, starting with "/". */
  path: string;
}

export interface DonationWallet {
  label: string;
  address: string;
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
  logoPath: string;
  defaultOgImage: string;
  ogImageWidth: number;
  ogImageHeight: number;
  navigation: NavigationEntry[];
  donations: {
    /** Used only when VITE_PAYPAL_DONATION_URL is not set. */
    paypalFallbackUrl: string;
    /** EVM address that receives MetaMask donations on every listed network. */
    evmAddress: string;
    wallets: DonationWallet[];
  };
}

const config: SiteConfig = raw;

/**
 * Canonical origin without a trailing slash. VITE_SITE_URL overrides the
 * value in site.json (for example on a staging domain).
 */
export const SITE_ORIGIN: string = (
  (import.meta.env.VITE_SITE_URL as string | undefined)?.trim() || config.origin
).replace(/\/+$/, "");

export const SITE: SiteConfig = config;
