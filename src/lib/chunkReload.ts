import { CHUNK_RELOAD_KEY } from "@/config/storageKeys";

/**
 * After a deploy the page chunks get new file names, so a tab opened before
 * it fails to import them. Vite reports that as "vite:preloadError": reload
 * once to pick up the new build. If the reload was already tried, do
 * nothing and let the error boundary show its message.
 */
export function installChunkReload(): void {
  window.addEventListener("vite:preloadError", (event) => {
    // Offline: a reload would replace the site with the browser's own error
    // page, so the boundary shows its message instead.
    if (navigator.onLine === false) return;
    try {
      if (window.sessionStorage.getItem(CHUNK_RELOAD_KEY)) return;
      window.sessionStorage.setItem(CHUNK_RELOAD_KEY, "1");
    } catch {
      // Storage blocked: a reload could loop, so leave it to the boundary.
      return;
    }
    event.preventDefault();
    window.location.reload();
  });
}

/** Forgets the reload attempt once a page has rendered. */
export function clearChunkReloadFlag(): void {
  try {
    window.sessionStorage.removeItem(CHUNK_RELOAD_KEY);
  } catch {
    // Storage blocked: nothing was stored either.
  }
}
