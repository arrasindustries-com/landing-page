// @ts-check
/**
 * Reads the route table out of src/router.tsx, so the build script knows
 * which source file renders each path without keeping a second list.
 */

const LAZY_IMPORT = /const (\w+) = (?:lazy|page)\(\(\) => import\("\.\/([\w/-]+)"\)\);/g;
const ROUTE = /<Route\s+(index|path="([^"]+)")\s+element=\{<(\w+) \/>\}/g;

/**
 * @typedef {object} RouterEntry
 * @property {string} path    Route path; "*" is the catch-all.
 * @property {string} source  Source file of the page, as the build manifest names it.
 */

/**
 * @param {string} routerSource  Text of src/router.tsx.
 * @returns {RouterEntry[]}
 */
export function parseRouter(routerSource) {
  const files = new Map(
    [...routerSource.matchAll(LAZY_IMPORT)].map((match) => [match[1] ?? "", `src/${match[2]}.tsx`]),
  );
  const entries = [...routerSource.matchAll(ROUTE)].map((match) => {
    const component = match[3] ?? "";
    const source = files.get(component);
    if (!source) throw new Error(`router: no lazy import found for <${component} />`);
    return { path: match[2] ?? "/", source };
  });
  if (entries.length === 0) throw new Error("router: no <Route> with a page element found");
  return entries;
}
