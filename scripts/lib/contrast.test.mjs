// @ts-check
import { describe, expect, it } from "vitest";
import { contrastRatio, parseHex, readHexProperties } from "./contrast.mjs";

describe("contrastRatio", () => {
  it("is 21 for black on white and 1 for a colour on itself", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 5);
    expect(contrastRatio("#975a16", "#975a16")).toBeCloseTo(1, 5);
  });

  it("does not depend on the order of the colours", () => {
    expect(contrastRatio("#fff", "#767676")).toBeCloseTo(contrastRatio("#767676", "#fff"), 10);
  });

  it("puts #767676 on white just above the 4.5 threshold", () => {
    const ratio = contrastRatio("#767676", "#ffffff");
    expect(ratio).toBeGreaterThan(4.5);
    expect(ratio).toBeLessThan(4.6);
  });
});

describe("parseHex", () => {
  it("reads short and long forms", () => {
    expect(parseHex("#fff")).toEqual([255, 255, 255]);
    expect(parseHex("#1c1c1a")).toEqual([28, 28, 26]);
  });

  it("rejects anything else", () => {
    expect(() => parseHex("rgb(0 0 0)")).toThrow();
    expect(() => parseHex("#12")).toThrow();
  });
});

describe("readHexProperties", () => {
  const CSS = ":root {\n  --a: 1px;\n}\n\n:root {\n  color-scheme: light;\n  --text: #111111;\n  --soft: rgba(0, 0, 0, 0.1);\n  --bg: #fff;\n}\n";

  it("reads the hex properties of the rule with the marker only", () => {
    expect(readHexProperties(CSS, ":root", "color-scheme: light")).toEqual({
      text: "#111111",
      bg: "#fff",
    });
  });

  it("fails when the rule is missing", () => {
    expect(() => readHexProperties(CSS, ":root", "color-scheme: dark")).toThrow();
  });
});
