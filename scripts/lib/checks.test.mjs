// @ts-check
import { describe, expect, it } from "vitest";
import {
  findForeignEmails,
  findInsecureUrls,
  findLongDashes,
  findRouteMismatches,
} from "./checks.mjs";

describe("findLongDashes", () => {
  it("finds em and en dashes, literal or escaped", () => {
    expect(findLongDashes("uno \u2014 due")).toHaveLength(1);
    expect(findLongDashes("2020\u20132024")).toHaveLength(1);
    expect(findLongDashes('"a \\u2014 b"')).toHaveLength(1);
    expect(findLongDashes('"a \\u2013 b"')).toHaveLength(1);
  });

  it("accepts hyphens and minus signs", () => {
    expect(findLongDashes("2-6 settimane, open-source, a - b")).toEqual([]);
  });

  it("returns the surrounding text", () => {
    expect(findLongDashes("prima \u2014 dopo")[0]).toContain("prima");
  });
});

describe("findInsecureUrls", () => {
  const allowed = ["http://www.w3.org/"];

  it("finds plain-HTTP addresses once each", () => {
    expect(findInsecureUrls('a href="http://10.0.0.1:8080/" x http://10.0.0.1:8080/', allowed)).toEqual([
      "http://10.0.0.1:8080/",
    ]);
  });

  it("ignores https and the allowed prefixes", () => {
    expect(findInsecureUrls("https://example.org http://www.w3.org/2000/svg", allowed)).toEqual([]);
  });
});

describe("findForeignEmails", () => {
  const placeholders = ["nome@azienda.it"];

  it("accepts the site's own domain and the placeholders, in any case", () => {
    expect(
      findForeignEmails("Info@Studio.example nome@azienda.it", "studio.example", placeholders),
    ).toEqual([]);
  });

  it("reports any other address", () => {
    expect(findForeignEmails("x someone@gmail.com y", "studio.example", placeholders)).toEqual([
      "someone@gmail.com",
    ]);
  });
});

describe("findRouteMismatches", () => {
  it("passes when both lists hold the same paths in any order", () => {
    expect(findRouteMismatches(["/", "/a"], ["/a", "/"])).toEqual([]);
  });

  it("names a path missing on either side", () => {
    const problems = findRouteMismatches(["/", "/new"], ["/", "/old"]);
    expect(problems).toHaveLength(2);
    expect(problems[0]).toContain("/new");
    expect(problems[1]).toContain("/old");
  });
});
