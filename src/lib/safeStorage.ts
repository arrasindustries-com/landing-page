/**
 * localStorage wrapper that never throws.
 *
 * Some privacy modes and sandboxed iframes block storage and make every
 * access throw a SecurityError; without this guard the providers that read
 * the saved language and theme would crash the app before the first render.
 * When storage is unavailable, values are kept in memory for the session.
 */
const memory = new Map<string, string>();

function storage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

export const safeStorage = {
  get(key: string): string | null {
    try {
      const value = storage()?.getItem(key);
      if (value !== null && value !== undefined) return value;
    } catch {
      // Storage blocked: fall through to the in-memory value.
    }
    return memory.get(key) ?? null;
  },
  set(key: string, value: string): void {
    memory.set(key, value);
    try {
      storage()?.setItem(key, value);
    } catch {
      // Storage blocked or full: the in-memory value is enough for this session.
    }
  },
};
