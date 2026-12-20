/**
 * Browser storage keys, declared once. public/theme-init.js runs before the
 * bundle and cannot import this file: it repeats THEME_STORAGE_KEY by hand.
 */
export const LANGUAGE_STORAGE_KEY = "language";
export const THEME_STORAGE_KEY = "arras-theme";
/** sessionStorage flag: one reload has already been tried after a failed chunk. */
export const CHUNK_RELOAD_KEY = "arras-chunk-reload";
