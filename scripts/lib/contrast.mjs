// @ts-check
/**
 * WCAG 2.x contrast between two sRGB colours, and a reader for the custom
 * properties of a CSS rule. Pure functions, used by scripts/contrast.mjs.
 */

/**
 * @param {string} hex  "#rrggbb" or "#rgb".
 * @returns {[number, number, number]} Channels from 0 to 255.
 */
export function parseHex(hex) {
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!match?.[1]) throw new Error(`not a hex colour: "${hex}"`);
  const digits = match[1].length === 3 ? match[1].replace(/./g, "$&$&") : match[1];
  const value = Number.parseInt(digits, 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

/**
 * Relative luminance as defined by WCAG 2.x.
 * @param {string} hex
 */
export function luminance(hex) {
  const [r, g, b] = parseHex(hex).map((channel) => {
    const c = channel / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * (r ?? 0) + 0.7152 * (g ?? 0) + 0.0722 * (b ?? 0);
}

/**
 * Contrast ratio of two colours, from 1 to 21.
 * @param {string} a
 * @param {string} b
 */
export function contrastRatio(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return ((light ?? 0) + 0.05) / ((dark ?? 0) + 0.05);
}

/**
 * Hex custom properties declared in the rule that opens with `selector` and
 * contains `marker` (several rules may share a selector).
 * @param {string} css
 * @param {string} selector  For example ":root".
 * @param {string} marker    Text found only in the wanted rule.
 * @returns {Record<string, string>} Property name (without "--") to colour.
 */
export function readHexProperties(css, selector, marker) {
  const start = css.indexOf(`${selector} {\n  ${marker}`);
  if (start < 0) throw new Error(`no "${selector}" rule starting with "${marker}" in the CSS`);
  const body = css.slice(start, css.indexOf("}", start));
  return Object.fromEntries(
    [...body.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{3,6});/g)].map((match) => [match[1], match[2]]),
  );
}
