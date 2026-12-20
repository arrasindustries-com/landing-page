/** How long to wait before the second attempt of a failed page import. */
export const IMPORT_RETRY_MS = 1500;

/**
 * Wraps a loader so that a failure is retried once after a pause. A lazy
 * page whose import fails on a brief network drop would otherwise stay
 * failed until a full reload, because React keeps the rejected promise.
 *
 * @param load    Starts the work; called again for the second attempt.
 * @param delayMs Pause before the second attempt.
 */
export function retryOnce<T>(load: () => Promise<T>, delayMs = IMPORT_RETRY_MS): () => Promise<T> {
  return () =>
    load().catch(
      () =>
        new Promise<T>((resolve, reject) => {
          setTimeout(() => load().then(resolve, reject), delayMs);
        }),
    );
}

/** A value built from a loader, which can be built again after a failure. */
export interface Renewable<V> {
  /** The value in use. After a failure it stays the failed one until `renew`. */
  current: () => V;
  /** Builds a new value if the loader of the current one failed; otherwise does nothing. */
  renew: () => void;
}

/**
 * Keeps a value built from a loader and can replace it after the loader
 * failed. React.lazy keeps a rejected import for good, so a page that failed
 * to load would stay failed until a full reload: after `renew` the next
 * render gets a fresh lazy component and the import is tried again.
 *
 * The failed value is not replaced on its own: React must render it once
 * more to show the error, and a new value at that point would start another
 * import instead, in a loop with no error message.
 *
 * @param load  Starts the work; a failure is passed on unchanged.
 * @param build Makes the value from a loader (for a page, React.lazy).
 */
export function createRenewable<T, V>(
  load: () => Promise<T>,
  build: (load: () => Promise<T>) => V,
): Renewable<V> {
  let failed = false;
  const tracked = (): Promise<T> =>
    load().catch((error: unknown) => {
      failed = true;
      throw error;
    });
  let current = build(tracked);
  return {
    current: () => current,
    renew: () => {
      if (!failed) return;
      failed = false;
      current = build(tracked);
    },
  };
}

/** What the reload button of a failed page does next. */
export type ReloadStep = "retry" | "reload";

/**
 * Chooses between trying the page again inside the application and a full
 * reload. The first press retries in place. If that has already failed, the
 * files of the build may have changed (a deploy), which only a full reload
 * picks up; offline it would replace the site with the browser's own error
 * page, so the retry in place is kept.
 *
 * @param retried Whether a retry in place was already made for this page.
 * @param online  Whether the browser reports a network connection.
 */
export function nextReloadStep(retried: boolean, online: boolean): ReloadStep {
  return retried && online ? "reload" : "retry";
}

/** Shortest time between two accepted submissions of the same form. */
export const REPEAT_WINDOW_MS = 1000;

/**
 * Returns a function that answers true the first time it is called and
 * false for calls that follow within the window, so a double click on a
 * submit button opens one tab, not two.
 *
 * @param windowMs Time during which a repeated call is refused.
 * @param now      Clock, replaceable in tests.
 */
export function createRepeatGuard(
  windowMs = REPEAT_WINDOW_MS,
  now: () => number = Date.now,
): () => boolean {
  let last = Number.NEGATIVE_INFINITY;
  return () => {
    const time = now();
    if (time - last < windowMs) return false;
    last = time;
    return true;
  };
}
