// @ts-check
import { describe, expect, it } from "vitest";
import {
  appendToHead,
  insertStaticContent,
  removeMeta,
  replaceCanonical,
  replaceJsonLd,
  replaceLang,
  replaceMeta,
  replaceTitle,
  serializeJsonLd,
} from "./html.mjs";

const HTML = `<!doctype html>
<html lang="it">
  <head>
    <meta name="description" content="" />
    <meta property="og:title" content="old" />
    <meta property="og:description" content="" />
    <link rel="canonical" href="" />
    <script id="ld" type="application/ld+json">{}</script>
    <title>Old</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`;

describe("removeMeta", () => {
  it("removes only the tag that carries the selector, with its line", () => {
    const out = removeMeta(HTML, 'property="og:title"');
    expect(out).not.toContain("og:title");
    expect(out).toContain('<meta name="description" content="" />\n    <meta property="og:description"');
  });

  it("throws when the tag is missing", () => {
    expect(() => removeMeta(HTML, 'property="og:url"')).toThrow(/og:url/);
  });
});

describe("replaceMeta", () => {
  it("changes only the tag that carries the selector", () => {
    const out = replaceMeta(HTML, 'property="og:title"', "New");
    expect(out).toContain('<meta property="og:title" content="New" />');
    expect(out).toContain('<meta name="description" content="" />');
    expect(out).toContain('<meta property="og:description" content="" />');
  });

  it("escapes quotes, ampersands and angle brackets", () => {
    const out = replaceMeta(HTML, 'name="description"', 'A "b" & <c>');
    expect(out).toContain('content="A &quot;b&quot; &amp; &lt;c&gt;"');
  });

  it("writes replacement patterns such as $1 literally", () => {
    expect(replaceMeta(HTML, 'name="description"', "costa $1 e $&")).toContain(
      'content="costa $1 e $&amp;"',
    );
  });

  it("throws when the tag is missing", () => {
    expect(() => replaceMeta(HTML, 'name="keywords"', "x")).toThrow(/keywords/);
  });
});

describe("replaceCanonical", () => {
  it("sets the address", () => {
    expect(replaceCanonical(HTML, "https://site.example/a")).toContain(
      '<link rel="canonical" href="https://site.example/a" />',
    );
  });

  it("removes the tag for a page without a canonical", () => {
    expect(replaceCanonical(HTML, null)).not.toContain("canonical");
  });

  it("throws when the tag is missing", () => {
    expect(() => replaceCanonical("<head></head>", "x")).toThrow(/canonical/);
  });
});

describe("title, lang and head", () => {
  it("replaces the title, escaped", () => {
    expect(replaceTitle(HTML, "A & B")).toContain("<title>A &amp; B</title>");
    expect(() => replaceTitle("<head></head>", "x")).toThrow();
  });

  it("replaces the language", () => {
    expect(replaceLang(HTML, "en")).toContain('<html lang="en">');
  });

  it("appends lines before the end of the head", () => {
    const out = appendToHead(HTML, ['<link rel="modulepreload" href="/a.js" />']);
    expect(out.indexOf("/a.js")).toBeLessThan(out.indexOf("</head>"));
    expect(out.indexOf("/a.js")).toBeGreaterThan(out.indexOf("<title>"));
  });
});

describe("JSON-LD", () => {
  it("escapes < so a value cannot close the script element", () => {
    const text = serializeJsonLd({ name: "</script><script>alert(1)" });
    expect(text).not.toContain("<");
    expect(JSON.parse(text).name).toBe("</script><script>alert(1)");
  });

  it("fills the script with the given id and throws without it", () => {
    expect(replaceJsonLd(HTML, "ld", { a: 1 })).toContain('type="application/ld+json">{"a":1}</script>');
    expect(() => replaceJsonLd(HTML, "other", {})).toThrow(/other/);
  });
});

describe("insertStaticContent", () => {
  const content = {
    heading: "Titolo <b>",
    description: "Testo & altro",
    notice: "Attivate JavaScript.",
    navLabel: "Pagine",
    links: [{ name: "Chi siamo", href: "/about" }],
    email: "info@site.example",
    phoneDisplay: "+39 000 000",
    phoneHref: "+39000000",
  };

  it("puts an escaped noscript block before the root", () => {
    const out = insertStaticContent(HTML, content);
    expect(out).toContain("<h1>Titolo &lt;b&gt;</h1>");
    expect(out).toContain("<p>Testo &amp; altro</p>");
    expect(out).toContain('<a href="/about">Chi siamo</a>');
    expect(out).toContain('href="mailto:info@site.example"');
    expect(out).toContain('href="tel:+39000000"');
    expect(out.indexOf("<noscript>")).toBeLessThan(out.indexOf('<div id="root">'));
  });

  it("refuses to run twice on the same file", () => {
    expect(() => insertStaticContent(insertStaticContent(HTML, content), content)).toThrow(
      /noscript/,
    );
  });
});
