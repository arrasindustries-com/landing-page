// @ts-check
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseRouter } from "./router.mjs";

const SOURCE = `
const HomePage = lazy(() => import("./pages/HomePage"));
const AboutPage = page(() => import("./pages/AboutPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));
<Route index element={<HomePage />} />
<Route path="/about" element={<AboutPage />} />
<Route path="*" element={<NotFoundPage />} />
`;

describe("parseRouter", () => {
  it("pairs each path with the source file of its page", () => {
    expect(parseRouter(SOURCE)).toEqual([
      { path: "/", source: "src/pages/HomePage.tsx" },
      { path: "/about", source: "src/pages/AboutPage.tsx" },
      { path: "*", source: "src/pages/NotFoundPage.tsx" },
    ]);
  });

  it("throws on a route whose component has no lazy import", () => {
    expect(() => parseRouter('<Route path="/x" element={<Missing />} />')).toThrow(/Missing/);
  });

  it("throws when it recognises no route at all", () => {
    expect(() => parseRouter("export const nothing = 1;")).toThrow(/no <Route>/);
  });

  it("reads the real router: a home route, a catch-all and no duplicates", () => {
    const entries = parseRouter(readFileSync("src/router.tsx", "utf-8"));
    const paths = entries.map((entry) => entry.path);
    expect(paths).toContain("/");
    expect(paths).toContain("*");
    expect(new Set(paths).size).toBe(paths.length);
  });
});
