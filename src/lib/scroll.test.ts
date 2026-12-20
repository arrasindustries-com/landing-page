import { describe, expect, it } from "vitest";
import { hashTarget } from "./scroll";

describe("hashTarget", () => {
  it("reads the id out of a fragment, decoding it", () => {
    expect(hashTarget("#pubblicazioni")).toBe("pubblicazioni");
    expect(hashTarget("#100%25")).toBe("100%");
    expect(hashTarget("")).toBe("");
  });

  // A truncated link used to throw URIError and blank the whole site.
  it.each(["#%", "#%E0%A4%A", "#a%zz"])("does not throw on the malformed fragment %j", (hash) => {
    expect(hashTarget(hash)).toBe(hash.slice(1));
  });
});
