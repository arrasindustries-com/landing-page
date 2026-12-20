/**
 * Cross-references between the copy and the data files. A name or a DOI
 * typed wrongly in a content file would otherwise only drop the entry from
 * the page without any error.
 */
import { describe, expect, it } from "vitest";
import { MAIN_NAV_LINKS, NAV_LINKS } from "@/config/navigation";
import { projects } from "@/lib/projects";
import { publications } from "@/lib/publications";
import { findPapers, findWork } from "@/lib/serviceProof";
import { team } from "@/lib/team";
import { translations } from "@/lib/translations";
import { ROUTE_PATHS } from "@/seo/routePaths";
import { gestionaliPage } from "./gestionali";
import { homeContent } from "./home";
import { sitiWebPage } from "./siti-web";
import { SUPPORT_DEMO_PROJECT } from "./support";
import { web3Page } from "./web3";

const LANGUAGES = ["it", "en"] as const;
const SERVICE_PAGES = [gestionaliPage, sitiWebPage, web3Page];
const LONG_DASH = /[\u2013\u2014]/;

describe("references from the copy to the data files", () => {
  it.each(LANGUAGES)("home (%s): every featured name is a project or a website", (language) => {
    expect(findWork(homeContent[language].work.featured).missing).toEqual([]);
  });

  it.each(SERVICE_PAGES.map((page) => [page.path, page] as const))(
    "%s: every proof entry exists, in both languages",
    (_path, page) => {
      for (const language of LANGUAGES) {
        const proof = page[language].proof;
        expect(findWork(proof?.work ?? []).missing).toEqual([]);
        expect(findPapers(proof?.paperDois ?? []).missing).toEqual([]);
      }
    },
  );

  it("every project paper is in the publication list", () => {
    const dois = projects.flatMap((project) => project.paperDoi ?? []);
    expect(dois.length).toBeGreaterThan(0);
    expect(findPapers(dois).missing).toEqual([]);
  });

  it("the project named on the support page has a public demo", () => {
    expect(projects.find((project) => project.name === SUPPORT_DEMO_PROJECT)?.demo).toMatch(
      /^https:\/\//,
    );
  });

  it("publications have distinct DOIs", () => {
    const dois = publications.flatMap((paper) => paper.doi ?? []);
    expect(new Set(dois).size).toBe(dois.length);
  });
});

describe("navigation", () => {
  it("lists only pages that exist, each once", () => {
    const paths = NAV_LINKS.map((link) => link.to);
    expect(new Set(paths).size).toBe(paths.length);
    for (const path of paths) expect(ROUTE_PATHS).toContain(path);
  });

  it("has a label for every entry in both languages", () => {
    for (const language of LANGUAGES) {
      for (const link of NAV_LINKS) expect(translations[language].nav[link.label]).toBeTruthy();
    }
  });

  it("keeps footer-only pages out of the main menu", () => {
    expect(MAIN_NAV_LINKS.some((link) => link.footerOnly)).toBe(false);
    expect(MAIN_NAV_LINKS.length).toBeLessThan(NAV_LINKS.length);
  });
});

describe("house style", () => {
  it("has no long dashes in the copy", () => {
    const copy = JSON.stringify([homeContent, SERVICE_PAGES, translations, team]);
    expect(LONG_DASH.test(copy)).toBe(false);
  });
});
