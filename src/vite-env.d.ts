/// <reference types="vite/client" />

/** Short git hash of the build, or "dev". Set by `define` in vite.config.ts. */
declare const __BUILD_REV__: string;
/** Build date as YYYY-MM-DD. Set by `define` in vite.config.ts. */
declare const __BUILD_DATE__: string;

/** Optional settings read at build time; see .env.example. */
interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_PAYPAL_DONATION_URL?: string;
}

interface Window {
  /** Wallet injected by a browser extension or by a wallet's own browser. */
  ethereum?: import("@/lib/walletDonation").Eip1193Provider;
}
