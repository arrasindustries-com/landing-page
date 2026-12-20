// @ts-check
/**
 * Pure checks run on the text of the built files. Each returns the list of
 * problems it found; an empty list means the check passed.
 */

const LONG_DASH = /[\u2013\u2014]|\\u201[34]/gi;
const INSECURE_URL = /http:\/\/[^\s"'`<>)\\]*/g;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const EXCERPT_RADIUS = 30;

/**
 * Finds en and em dashes, written literally or as a JavaScript escape, and
 * returns each with a little surrounding text.
 * @param {string} text
 * @returns {string[]}
 */
export function findLongDashes(text) {
  return [...text.matchAll(LONG_DASH)].map((match) => {
    const start = Math.max(0, match.index - EXCERPT_RADIUS);
    return text.slice(start, match.index + match[0].length + EXCERPT_RADIUS).replace(/\s+/g, " ");
  });
}

/**
 * Finds plain-HTTP addresses. Prefixes in `allowed` are identifiers, not
 * links (XML namespaces and the like).
 * @param {string} text
 * @param {readonly string[]} allowed
 * @returns {string[]}
 */
export function findInsecureUrls(text, allowed) {
  const found = text.match(INSECURE_URL) ?? [];
  return [...new Set(found)].filter((url) => !allowed.some((prefix) => url.startsWith(prefix)));
}

/**
 * Finds email addresses that are neither on the site's own domain nor one
 * of the form placeholders.
 * @param {string} text
 * @param {string} ownDomain
 * @param {readonly string[]} placeholders
 * @returns {string[]}
 */
export function findForeignEmails(text, ownDomain, placeholders) {
  const suffix = `@${ownDomain.toLowerCase()}`;
  const found = text.match(EMAIL) ?? [];
  return [...new Set(found)].filter((address) => {
    const lower = address.toLowerCase();
    return !lower.endsWith(suffix) && !placeholders.includes(lower);
  });
}

/**
 * Compares the paths the router serves with the paths that have SEO data.
 * @param {readonly string[]} routerPaths
 * @param {readonly string[]} seoPaths
 * @returns {string[]} One message per path present on one side only.
 */
export function findRouteMismatches(routerPaths, seoPaths) {
  return [
    ...routerPaths
      .filter((path) => !seoPaths.includes(path))
      .map((path) => `${path} is in the router but has no entry in src/seo/routePaths.ts`),
    ...seoPaths
      .filter((path) => !routerPaths.includes(path))
      .map((path) => `${path} is in src/seo/routePaths.ts but not in the router`),
  ];
}
