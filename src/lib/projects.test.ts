import { describe, expect, it } from "vitest";
import { displayUrl, hostName, projects, websites, workLinks } from "./projects";
import { groupPublications, publications } from "./publications";
import { buildLegalLine } from "./legal";

describe("displayUrl and hostName", () => {
  it("drops the scheme, www and a trailing slash", () => {
    expect(displayUrl("https://www.example.org/")).toBe("example.org");
    expect(displayUrl("https://example.org/a/b/")).toBe("example.org/a/b");
    expect(hostName("https://www.example.org/a")).toBe("example.org");
  });
});

describe("workLinks", () => {
  it("lists page, demo, repository and paper in reading order", () => {
    const links = workLinks({
      url: "https://project.example/",
      demo: "https://demo.example/",
      repo: "https://code.example/repo",
      paperDoi: "10.1000/xyz",
    });
    expect(links.map((link) => link.kind)).toEqual(["page", "demo", "repo", "paper"]);
    expect(links[3]).toEqual({ kind: "paper", url: "https://doi.org/10.1000/xyz", display: "10.1000/xyz" });
  });

  it("lists a page that is the repository once, as the repository", () => {
    const url = "https://code.example/repo";
    expect(workLinks({ url, repo: url }).map((link) => link.kind)).toEqual(["repo"]);
  });

  it("gives a website its page only", () => {
    expect(workLinks({ url: "https://site.example/" })).toEqual([
      { kind: "page", url: "https://site.example/", display: "site.example" },
    ]);
  });
});

describe("project and website data", () => {
  it("links only to https addresses", () => {
    const urls = [...projects, ...websites].flatMap((item) => workLinks(item).map((link) => link.url));
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) expect(url.startsWith("https://")).toBe(true);
  });
});

describe("groupPublications", () => {
  it("keeps every publication, grouped by type and newest first", () => {
    const groups = groupPublications(publications);
    expect(groups.reduce((total, group) => total + group.items.length, 0)).toBe(publications.length);
    for (const group of groups) {
      expect(group.items.every((item) => item.type === group.type)).toBe(true);
      const years = group.items.map((item) => item.year);
      expect(years).toEqual([...years].sort((a, b) => b - a));
    }
  });

  it("leaves out types with no publication", () => {
    expect(groupPublications([])).toEqual([]);
  });
});

describe("buildLegalLine", () => {
  const labels = { vat: "P. IVA", office: "Sede legale" };
  const none = { legalName: null, vatNumber: null, registeredOffice: null, githubUrl: null, linkedinUrl: null };

  it("is the copyright notice alone when no legal data exists", () => {
    expect(buildLegalLine(none, "Studio", 2026, labels)).toEqual(["© 2026 Studio"]);
  });

  it("adds only the fields that exist", () => {
    expect(
      buildLegalLine({ ...none, legalName: "Studio S.r.l.", vatNumber: "01234567890" }, "Studio", 2026, labels),
    ).toEqual(["© 2026 Studio S.r.l.", "P. IVA 01234567890"]);
  });
});
