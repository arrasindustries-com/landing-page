/** Extra space left between the fixed header and a scroll target, in px. */
const TARGET_GAP = 10;
/** How long a hash target is awaited while a lazy page is still loading. */
const TARGET_TIMEOUT_MS = 4000;

/** Height of the fixed header bar, read from the --header-h CSS variable. */
function headerHeight(): number {
  const value = getComputedStyle(document.documentElement).getPropertyValue("--header-h");
  return Number.parseFloat(value) || 0;
}

/**
 * Id named by a URL fragment ("#sezione" gives "sezione"). A fragment that
 * is not valid percent-encoding, as in a truncated link, is used as written
 * instead of throwing.
 */
export function hashTarget(hash: string): string {
  const raw = hash.replace(/^#/, "");
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

/**
 * Scrolls to the element with the given id, below the fixed header, and
 * moves keyboard focus to it so the next Tab continues from there.
 * Returns false when no such element exists.
 */
export function scrollToId(id: string): boolean {
  const el = document.getElementById(id);
  if (!el) return false;

  const top = window.scrollY + el.getBoundingClientRect().top - headerHeight() - TARGET_GAP;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });

  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
  return true;
}

/**
 * Same as scrollToId, for a target that may not be in the document yet (a
 * lazy route that is still loading). Returns a function that stops waiting.
 */
export function scrollToIdWhenReady(id: string): () => void {
  if (scrollToId(id)) return () => {};

  const observer = new MutationObserver(() => {
    if (scrollToId(id)) stop();
  });
  const timer = window.setTimeout(stop, TARGET_TIMEOUT_MS);
  function stop() {
    observer.disconnect();
    window.clearTimeout(timer);
  }
  observer.observe(document.body, { childList: true, subtree: true });
  return stop;
}
