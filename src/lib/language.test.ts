import { describe, expect, it } from "vitest";
import { detectInitialLanguage, withoutLanguageParam } from "./language";

describe("detectInitialLanguage", () => {
  it("prefers the URL parameter to the saved choice", () => {
    expect(detectInitialLanguage("?lang=en", "it")).toBe("en");
    expect(detectInitialLanguage("?a=1&lang=it", "en")).toBe("it");
  });

  it("uses the saved choice when the URL names no language", () => {
    expect(detectInitialLanguage("", "en")).toBe("en");
    expect(detectInitialLanguage("?lang=xx", "en")).toBe("en");
    expect(detectInitialLanguage("?lang=EN", "en")).toBe("en");
  });

  it("falls back to Italian", () => {
    expect(detectInitialLanguage("", null)).toBe("it");
    expect(detectInitialLanguage("?lang=de", "fr")).toBe("it");
  });
});

describe("withoutLanguageParam", () => {
  it("drops only the language parameter and keeps path, query and hash", () => {
    expect(withoutLanguageParam("https://site.example/about?lang=en")).toBe(
      "https://site.example/about",
    );
    expect(withoutLanguageParam("https://site.example/portfolio?a=1&lang=en#ricerca")).toBe(
      "https://site.example/portfolio?a=1#ricerca",
    );
  });

  it("is null when there is nothing to drop, so the address is left alone", () => {
    expect(withoutLanguageParam("https://site.example/about?a=1#x")).toBeNull();
  });
});
