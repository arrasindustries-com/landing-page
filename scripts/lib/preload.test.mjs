// @ts-check
import { describe, expect, it } from "vitest";
import { fontFiles, routeModules } from "./preload.mjs";

/** @type {import("./preload.mjs").Manifest} */
const MANIFEST = {
  "index.html": { file: "static/index.js", imports: ["_react.js"], isEntry: true },
  "_react.js": { file: "static/react.js" },
  "_shared.js": { file: "static/shared.js", imports: ["_react.js", "index.html"] },
  "src/pages/AboutPage.tsx": {
    file: "static/About.js",
    imports: ["_react.js", "index.html", "_shared.js"],
  },
  "node_modules/font/files/text-latin.woff2": { file: "static/text-latin-abc.woff2" },
};

describe("routeModules", () => {
  it("lists the page and its imports, without what the entry already loads", () => {
    expect(routeModules(MANIFEST, "src/pages/AboutPage.tsx", "index.html")).toEqual([
      "static/About.js",
      "static/shared.js",
    ]);
  });

  it("throws for a page the manifest does not know", () => {
    expect(() => routeModules(MANIFEST, "src/pages/Nope.tsx", "index.html")).toThrow(/Nope/);
  });
});

describe("fontFiles", () => {
  it("finds the built file of a font by its source name", () => {
    expect(fontFiles(MANIFEST, ["text-latin.woff2"])).toEqual(["static/text-latin-abc.woff2"]);
  });

  it("throws when a font is not in the build", () => {
    expect(() => fontFiles(MANIFEST, ["other.woff2"])).toThrow(/other\.woff2/);
  });
});
