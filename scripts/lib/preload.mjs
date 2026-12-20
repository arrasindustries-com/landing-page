// @ts-check
/**
 * Works out, from the Vite build manifest, which files a route needs beyond
 * those index.html already loads, so they can be fetched together with the
 * HTML instead of after the entry script has run.
 */

/**
 * @typedef {object} ManifestChunk
 * @property {string} file
 * @property {string[]} [imports]
 * @property {boolean} [isEntry]
 */
/** @typedef {Record<string, ManifestChunk>} Manifest */

/**
 * Keys of a chunk and of everything it imports statically, depth first.
 * @param {Manifest} manifest
 * @param {string} key
 * @param {Set<string>} [seen]
 * @returns {Set<string>}
 */
function staticClosure(manifest, key, seen = new Set()) {
  if (seen.has(key)) return seen;
  const chunk = manifest[key];
  if (!chunk) throw new Error(`build manifest has no entry "${key}"`);
  seen.add(key);
  for (const imported of chunk.imports ?? []) staticClosure(manifest, imported, seen);
  return seen;
}

/**
 * Script files of a page that the entry does not already load.
 * @param {Manifest} manifest
 * @param {string} pageKey   Manifest key of the page, for example "src/pages/AboutPage.tsx".
 * @param {string} entryKey  Manifest key of the entry, "index.html".
 * @returns {string[]} File paths relative to the output folder.
 */
export function routeModules(manifest, pageKey, entryKey) {
  const loadedByEntry = staticClosure(manifest, entryKey);
  return [...staticClosure(manifest, pageKey)]
    .filter((key) => !loadedByEntry.has(key))
    .flatMap((key) => manifest[key]?.file ?? []);
}

/**
 * Built files of the fonts whose source file names end with the given names.
 * @param {Manifest} manifest
 * @param {readonly string[]} fileNames  For example "archivo-latin-wdth-normal.woff2".
 * @returns {string[]}
 */
export function fontFiles(manifest, fileNames) {
  return fileNames.map((name) => {
    const entry = Object.entries(manifest).find(([key]) => key.endsWith(`/${name}`));
    if (!entry) throw new Error(`build manifest has no font file named ${name}`);
    return entry[1].file;
  });
}
