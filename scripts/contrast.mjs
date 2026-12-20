// @ts-check
/**
 * Prints the WCAG contrast of every text colour of src/index.css on the
 * backgrounds it is used on, and fails when a pair falls under 4.5:1. The
 * table in the comment at the top of the palette is this script's output.
 *
 * Usage: node scripts/contrast.mjs
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { contrastRatio, readHexProperties } from "./lib/contrast.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const MINIMUM = 4.5;
const TEXT = ["text", "text-muted", "text-soft", "accent", "danger"];
const BACKGROUNDS = ["page-bg", "surface", "surface-strong"];
/** surface-muted carries only these two (see the palette comment). */
const MUTED_TEXT = ["text", "text-muted"];

const css = readFileSync(join(ROOT, "src", "index.css"), "utf-8");
const light = readHexProperties(css, ":root", "color-scheme: light");
const dark = { ...light, ...readHexProperties(css, 'html[data-theme="dark"]', "color-scheme: dark") };

/** @type {string[]} */
const failures = [];

/**
 * Prints one row and records the pairs under the minimum.
 * @param {string} group
 * @param {Record<string, string>} vars
 * @param {string} foreground
 * @param {string[]} backgrounds
 */
function row(group, vars, foreground, backgrounds) {
  const cells = backgrounds.map((background) => {
    const fg = vars[foreground];
    const bg = vars[background];
    if (!fg || !bg) throw new Error(`contrast: --${fg ? background : foreground} is not a hex colour`);
    const ratio = contrastRatio(fg, bg);
    if (ratio < MINIMUM) failures.push(`${group}: --${foreground} on --${background} is ${ratio.toFixed(2)}`);
    return ratio.toFixed(1).padStart(4);
  });
  console.log(`  ${foreground.padEnd(12)} ${vars[foreground]}  ${cells.join(" / ")}`);
}

for (const [name, vars] of /** @type {const} */ ([["Light", light], ["Dark", dark]])) {
  console.log(`${name} (${BACKGROUNDS.map((key) => vars[key]).join(" / ")})`);
  for (const key of TEXT) row(name, vars, key, BACKGROUNDS);
  row(name, vars, "button-text", ["button-bg", "button-hover"]);
  console.log(`${name}, surface-muted (${vars["surface-muted"]})`);
  for (const key of MUTED_TEXT) row(`${name} surface-muted`, vars, key, ["surface-muted"]);
}

// The ink band: its own text colours on the band in each theme and on the
// raised surface inside it.
/** @type {Record<string, string>} */
const ink = { ...light, "ink-dark": dark.ink ?? "" };
console.log(`Ink band (${ink.ink} light / ${ink["ink-dark"]} dark / ${ink["ink-2"]} raised)`);
for (const key of ["ink-text", "ink-muted", "ink-accent"]) row("Ink band", ink, key, ["ink", "ink-dark", "ink-2"]);

if (failures.length > 0) {
  console.error(`\ncontrast: ${failures.length} pairs under ${MINIMUM}:1\n${failures.map((line) => `  - ${line}`).join("\n")}`);
  process.exit(1);
}
console.log(`\ncontrast: every pair is at least ${MINIMUM}:1.`);
