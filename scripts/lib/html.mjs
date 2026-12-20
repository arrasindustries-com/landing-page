// @ts-check
/**
 * Pure string helpers that patch the built index.html. Every helper throws
 * when the tag it is asked to change is not there, so a renamed or removed
 * placeholder fails the build instead of shipping a stale value.
 */

/** @param {string} text */
const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Escapes text placed between tags.
 * @param {string} value
 */
export function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

/**
 * Escapes text placed inside a double-quoted attribute.
 * @param {string} value
 */
export function escapeAttribute(value) {
  return escapeHtml(value).replaceAll('"', "&quot;");
}

/**
 * Sets the content of the one meta tag that carries `selector`, for example
 * `name="description"`. The match stays inside a single tag.
 * @param {string} html
 * @param {string} selector
 * @param {string} value
 */
export function replaceMeta(html, selector, value) {
  const pattern = new RegExp(
    `(<meta\\s[^>]*?${escapeRegExp(selector)}[^>]*?\\scontent=")[^"]*(")`,
  );
  if (!pattern.test(html)) {
    throw new Error(`no <meta ${selector} content="..."> tag in the HTML`);
  }
  return html.replace(pattern, (_match, before, after) => before + escapeAttribute(value) + after);
}

/**
 * Removes the one meta tag that carries `selector`, with its line.
 * @param {string} html
 * @param {string} selector
 */
export function removeMeta(html, selector) {
  const pattern = new RegExp(`[ \\t]*<meta\\s[^>]*?${escapeRegExp(selector)}[^>]*>\\n?`);
  if (!pattern.test(html)) throw new Error(`no <meta ${selector}> tag in the HTML`);
  return html.replace(pattern, "");
}

const CANONICAL_PATTERN = /(<link\s[^>]*?rel="canonical"[^>]*?\shref=")[^"]*("[^>]*>)/;

/**
 * Sets the canonical link, or removes the tag when `href` is null.
 * @param {string} html
 * @param {string | null} href
 */
export function replaceCanonical(html, href) {
  if (!CANONICAL_PATTERN.test(html)) {
    throw new Error('no <link rel="canonical" href="..."> tag in the HTML');
  }
  if (href === null) {
    return html.replace(new RegExp(`[ \\t]*${CANONICAL_PATTERN.source}\\n?`), "");
  }
  return html.replace(
    CANONICAL_PATTERN,
    (_match, before, after) => before + escapeAttribute(href) + after,
  );
}

/**
 * @param {string} html
 * @param {string} title
 */
export function replaceTitle(html, title) {
  const pattern = /<title>[^<]*<\/title>/;
  if (!pattern.test(html)) throw new Error("no <title> element in the HTML");
  return html.replace(pattern, () => `<title>${escapeHtml(title)}</title>`);
}

/**
 * @param {string} html
 * @param {string} lang
 */
export function replaceLang(html, lang) {
  const pattern = /<html lang="[^"]*"/;
  if (!pattern.test(html)) throw new Error('no <html lang="..."> in the HTML');
  return html.replace(pattern, () => `<html lang="${escapeAttribute(lang)}"`);
}

/**
 * Serialises JSON-LD for an inline script: "<" is written as an escape so
 * no value can close the script element.
 * @param {unknown} data
 */
export function serializeJsonLd(data) {
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}

/**
 * Fills the JSON-LD script that has the given id.
 * @param {string} html
 * @param {string} id
 * @param {unknown} data
 */
export function replaceJsonLd(html, id, data) {
  const pattern = new RegExp(
    `(<script id="${escapeRegExp(id)}" type="application/ld\\+json">)[\\s\\S]*?(</script>)`,
  );
  if (!pattern.test(html)) throw new Error(`no JSON-LD script with id "${id}" in the HTML`);
  return html.replace(pattern, (_match, open, close) => open + serializeJsonLd(data) + close);
}

/**
 * Adds lines just before the end of the head.
 * @param {string} html
 * @param {string[]} lines
 */
export function appendToHead(html, lines) {
  if (!html.includes("</head>")) throw new Error("no </head> in the HTML");
  if (lines.length === 0) return html;
  return html.replace("</head>", () => `${lines.map((line) => `  ${line}\n  `).join("")}</head>`);
}

/**
 * @typedef {object} StaticContent
 * @property {string} heading      The page's h1.
 * @property {string} description  One paragraph under it.
 * @property {string} notice       Sentence saying the full page needs JavaScript.
 * @property {string} navLabel     Accessible name of the list of pages.
 * @property {{ name: string, href: string }[]} links  Pages of the site.
 * @property {string} email
 * @property {string} phoneDisplay
 * @property {string} phoneHref    Phone in E.164 form.
 */

/**
 * Markup shown when JavaScript is off: heading, description, links to the
 * pages and the contact details. It replaces nothing the application
 * renders, since browsers ignore noscript content when scripts run.
 * @param {StaticContent} content
 */
export function renderStaticContent(content) {
  const links = content.links
    .map((link) => `<li><a href="${escapeAttribute(link.href)}">${escapeHtml(link.name)}</a></li>`)
    .join("");
  return [
    "<noscript>",
    '      <div class="no-js">',
    `        <h1>${escapeHtml(content.heading)}</h1>`,
    `        <p>${escapeHtml(content.description)}</p>`,
    `        <nav aria-label="${escapeAttribute(content.navLabel)}"><ul>${links}</ul></nav>`,
    `        <p><a href="mailto:${escapeAttribute(content.email)}">${escapeHtml(content.email)}</a>, <a href="tel:${escapeAttribute(content.phoneHref)}">${escapeHtml(content.phoneDisplay)}</a></p>`,
    `        <p>${escapeHtml(content.notice)}</p>`,
    "      </div>",
    "    </noscript>",
  ].join("\n");
}

const ROOT_ELEMENT = '<div id="root"></div>';

/**
 * Puts the noscript block in front of the application root.
 * @param {string} html
 * @param {StaticContent} content
 */
export function insertStaticContent(html, content) {
  if (!html.includes(ROOT_ELEMENT)) throw new Error(`no ${ROOT_ELEMENT} in the HTML`);
  if (html.includes("<noscript>")) {
    throw new Error("the HTML already has a noscript block: run vite build before this script");
  }
  return html.replace(ROOT_ELEMENT, () => `${renderStaticContent(content)}\n    ${ROOT_ELEMENT}`);
}
