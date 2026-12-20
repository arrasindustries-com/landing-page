// @ts-check
/**
 * Browser smoke test of the built site. It serves the output folder with
 * `vite preview`, opens every route in Chrome and checks what a visitor
 * would notice first: the right status and HTML file, a single h1, no
 * console errors, no horizontal overflow, the right language, theme and
 * robots tags; then a few behaviours (scroll after navigation, mobile menu,
 * language switch, contact and donation forms, a malformed link, a larger
 * default font size on every route, a page chunk that fails to load and
 * then loads again) and a few layout rules that the eye catches first
 * (evidence rows, footer title block, tablet grid).
 *
 * The Content-Security-Policy of vercel.json is applied to every HTML
 * response, so a change that the policy would block in production shows up
 * here as a console error.
 *
 * Usage: node scripts/smoke.mjs [port] [outputDir]   (default: 4175 dist)
 * Needs a local Chrome; run `npm run build` first.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { preview } from "vite";
import { escapeHtml } from "./lib/html.mjs";
import { parseRouter } from "./lib/router.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DEFAULT_PORT = 4175;
const PORT = Number(process.argv[2] ?? DEFAULT_PORT);
const HOST = "127.0.0.1";
const OUT_DIR = resolve(process.argv[3] ?? join(ROOT, "dist"));

const WIDTHS = [320, 390, 768, 1440];
const VIEWPORT_HEIGHT = 900;
const MOBILE_WIDTH = 390;
const DESKTOP_WIDTH = 1440;
const LANGUAGES = ["it", "en"];
/** Language of the HTML files written by scripts/prerender-meta.mjs. */
const PRERENDERED_LANGUAGE = "it";
const DEFAULT_THEME = "light";
const THEMES = [DEFAULT_THEME, "dark"];
const UNKNOWN_PATH = "/pagina-che-non-esiste";
const CATCH_ALL = "*";
/** Route used where a test needs "another page" to navigate to or from. */
const SAMPLE_PAGE = "/about";
const CONTACT_PAGE = "/contatti";
/** Longest wait for the application to render or react. */
const TIMEOUT_MS = 8000;
/** A route change must be back at the top within this time. */
const SCROLL_RESET_MS = 100;
/** Time given to a new tab to appear, when checking that none does. */
const POPUP_WAIT_MS = 500;
const MENU_TOGGLE = 'button[aria-controls="mobile-menu"]';
/** The language switch is the header button that carries a lang attribute. */
const LANGUAGE_TOGGLE = "header button[lang]";
const OTHER_LANGUAGE = "en";
/** A fragment that is not valid percent-encoding, as in a truncated link. */
const MALFORMED_HASH = "#%E0%A4%A";
/** Narrow phones and the browser's "very large" default font size, in px. */
const NARROW_WIDTHS = [320, 360];
const LARGE_FONT_PX = 24;
const HOME_PAGE = "/";
const SUPPORT_PAGE = "/support";
/** Pages that carry a list of evidence rows. */
const EVIDENCE_PAGES = [HOME_PAGE, SAMPLE_PAGE];
/** Statement and proof label of an evidence row (see EvidenceList.tsx). */
const EVIDENCE_ROW = "main ul[aria-label] > li > a:has(> span.label:last-child)";
/** Cards of the "work" section of the home page: links to the projects. */
const WORK_CARD = 'main a[target="_blank"]:has(h3)';
/** Name of a phase in a process table (see SpecPhase in SpecTable.tsx). */
const PHASE_NAME = ".spec-table tbody th > span > span:last-child";
/** Values of the footer title block, and the legal line under it. */
const TITLE_BLOCK_VALUE = "footer dl dd";
const LEGAL_PART = "footer p.label > span";
/** Row of the theme control in the mobile menu, shown under 640px. */
const MENU_THEME_ROW = "#mobile-menu nav > div:last-child > div:last-child";
const PAYPAL_AMOUNT = 'main form [name="paypal-amount"]';
/** Folder of the archived renders, which must not be published. */
const ARCHIVED_ASSETS = "assets";

/** @typedef {import("playwright-core").Browser} Browser */
/** @typedef {import("playwright-core").BrowserContext} BrowserContext */
/** @typedef {import("playwright-core").Page} Page */

/**
 * Reads a string constant out of a TypeScript source file, so the test uses
 * the application's own value without a second copy.
 * @param {string} file  Path relative to the project root.
 * @param {string} name  Name of the exported constant.
 */
function readConstant(file, name) {
  const match = readFileSync(join(ROOT, file), "utf-8").match(
    new RegExp(`${name}\\s*=\\s*"([^"]+)"`),
  );
  if (!match?.[1]) throw new Error(`smoke: ${name} not found in ${file}`);
  return match[1];
}

/**
 * The policy production sends, without the directive that would rewrite the
 * local http:// requests to https://.
 */
function readContentSecurityPolicy() {
  /** @type {{ headers: { headers: { key: string, value: string }[] }[] }} */
  const config = JSON.parse(readFileSync(join(ROOT, "vercel.json"), "utf-8"));
  const header = config.headers
    .flatMap((rule) => rule.headers)
    .find((item) => item.key === "Content-Security-Policy");
  if (!header) throw new Error("smoke: no Content-Security-Policy header in vercel.json");
  return header.value
    .split(";")
    .map((directive) => directive.trim())
    .filter((directive) => directive !== "upgrade-insecure-requests")
    .join("; ");
}

const THEME_STORAGE_KEY = readConstant("src/config/storageKeys.ts", "THEME_STORAGE_KEY");
const CHUNK_RELOAD_KEY = readConstant("src/config/storageKeys.ts", "CHUNK_RELOAD_KEY");
const SITE_ORIGIN = /** @type {{ origin: string }} */ (
  JSON.parse(readFileSync(join(ROOT, "src", "config", "site.json"), "utf-8"))
).origin;
const SITE_HOST = new URL(SITE_ORIGIN).hostname;
const CSP = readContentSecurityPolicy();
const ROUTES = parseRouter(readFileSync(join(ROOT, "src", "router.tsx"), "utf-8"))
  .map((entry) => entry.path)
  .filter((path) => path !== CATCH_ALL);

/** @type {string[]} */
const failures = [];
let checksRun = 0;

/**
 * Records one check.
 * @param {boolean} passed
 * @param {string} message  What was expected, with enough context to find it.
 */
function expect(passed, message) {
  checksRun += 1;
  if (!passed) failures.push(message);
}

/**
 * Opens a browser context of the given width and theme, with the production
 * policy on HTML responses. Requests to any other host are refused: the test
 * must not reach outside services, and the site needs none to render.
 * @param {Browser} browser
 * @param {{ width: number, theme?: string }} options
 * @returns {Promise<BrowserContext>}
 */
async function openContext(browser, { width, theme = DEFAULT_THEME }) {
  const context = await browser.newContext({
    viewport: { width, height: VIEWPORT_HEIGHT },
    reducedMotion: "reduce",
  });
  context.setDefaultTimeout(TIMEOUT_MS);
  await context.addInitScript(
    ({ key, value }) => window.localStorage.setItem(key, value),
    { key: THEME_STORAGE_KEY, value: theme },
  );
  await context.route(
    (url) => url.hostname !== HOST,
    (route) => route.abort(),
  );
  await context.route(
    (url) => url.hostname === HOST,
    async (route) => {
      if (route.request().resourceType() !== "document") return route.fallback();
      const response = await route.fetch();
      return route.fulfill({
        response,
        headers: { ...response.headers(), "content-security-policy": CSP },
      });
    },
  );
  return context;
}

/**
 * Collects what the page logs as an error. The browser also logs the 404 of
 * the document itself, which is the expected answer for an unknown address:
 * that one message is left out, a failed script or image is not.
 * @param {Page} page
 * @returns {string[]}
 */
function collectErrors(page) {
  /** @type {string[]} */
  const errors = [];
  page.on("console", (message) => {
    if (message.type() !== "error") return;
    const isOwnDocument = message.location().url === page.url();
    if (!(isOwnDocument && page.url().includes(UNKNOWN_PATH))) errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(String(error)));
  return errors;
}

/**
 * Waits until the page of a route is on screen after a navigation inside
 * the application. The address changes before React has drawn the new
 * page, so the address alone is not enough: the canonical link is written
 * by the page itself once it has rendered.
 * @param {Page} page
 * @param {string} route
 */
function waitForRoute(page, route) {
  return page.waitForFunction(
    (canonical) =>
      document.querySelector('link[rel="canonical"]')?.getAttribute("href") === canonical &&
      document.querySelector('main [role="alert"]') === null &&
      document.querySelector("main h1") !== null,
    `${SITE_ORIGIN}${route}`,
  );
}

/**
 * What the matrix reads from a rendered page.
 * @param {Page} page
 */
function readPage(page) {
  return page.evaluate(() => ({
    headings: document.querySelectorAll("h1").length,
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    lang: document.documentElement.lang,
    theme: document.documentElement.dataset.theme,
    robots: document.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "",
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? null,
    title: document.title,
  }));
}

/**
 * What the layout rules read from a rendered page: how many lines some
 * short texts take and how rows and cards are arranged.
 * @param {Page} page
 */
function readLayout(page) {
  return page.evaluate(
    ({ evidenceRow, workCard, phaseName, titleBlockValue, legalPart }) => {
      /** @param {Element} element  Number of lines its text is set on. */
      const lineCount = (element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        return new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size;
      };
      /** @param {string} selector  Line counts of the matching elements. */
      const lines = (selector) =>
        [...document.querySelectorAll(selector)].map((element) => ({
          text: element.textContent ?? "",
          lines: lineCount(element),
        }));
      /** @type {Map<number, number>} */
      const cardsPerRow = new Map();
      for (const card of document.querySelectorAll(workCard)) {
        const top = Math.round(card.getBoundingClientRect().top);
        cardsPerRow.set(top, (cardsPerRow.get(top) ?? 0) + 1);
      }
      return {
        // "beside": the proof label is at the right of the statement.
        evidence: [...document.querySelectorAll(evidenceRow)].map((row) => {
          const [statement, proof] = [...row.children].map((child) =>
            child.getBoundingClientRect(),
          );
          return statement && proof && proof.left >= statement.right - 1 ? "beside" : "below";
        }),
        cardsPerRow: [...cardsPerRow.values()],
        phaseNames: lines(phaseName),
        titleBlockValues: lines(titleBlockValue),
        legalParts: lines(legalPart),
      };
    },
    {
      evidenceRow: EVIDENCE_ROW,
      workCard: WORK_CARD,
      phaseName: PHASE_NAME,
      titleBlockValue: TITLE_BLOCK_VALUE,
      legalPart: LEGAL_PART,
    },
  );
}

/**
 * Layout rules of one rendered page: rows of a list share one layout, short
 * values stay whole on one line, no card is left alone on a row.
 * @param {Page} page
 * @param {string} route
 * @param {string} where  Route, width, language and theme, for the messages.
 */
async function checkLayout(page, route, where) {
  const layout = await readLayout(page);

  if (EVIDENCE_PAGES.includes(route)) {
    expect(layout.evidence.length > 0, `${where}: no evidence rows found`);
    expect(
      new Set(layout.evidence).size <= 1,
      `${where}: evidence rows use different layouts (${layout.evidence.join(", ")})`,
    );
  }
  if (route === HOME_PAGE) {
    expect(layout.cardsPerRow.length > 0, `${where}: no work cards found`);
    expect(layout.phaseNames.length > 0, `${where}: no phase table found`);
    expect(
      new Set(layout.cardsPerRow).size <= 1,
      `${where}: work cards per row are ${layout.cardsPerRow.join(" + ")}, one is left alone`,
    );
  }
  for (const name of layout.phaseNames) {
    expect(name.lines === 1, `${where}: phase name "${name.text}" is on ${name.lines} lines`);
  }
  // The type names may take one line each; every other value is one word.
  const host = layout.titleBlockValues.find((value) => value.text === SITE_HOST);
  expect(host !== undefined, `${where}: the title block does not show ${SITE_HOST}`);
  expect(
    host === undefined || host.lines === 1,
    `${where}: "${SITE_HOST}" is split over ${host?.lines} lines in the title block`,
  );
  expect(layout.legalParts.length > 0, `${where}: no legal line in the footer`);
  for (const part of layout.legalParts.filter((item) => item.lines !== 1)) {
    expect(false, `${where}: "${part.text.trim()}" is split over ${part.lines} lines in the footer`);
  }
}

/**
 * Every route, at every width, in both languages and both themes.
 * @param {Browser} browser
 * @param {string} base
 */
async function checkPageMatrix(browser, base) {
  /** @type {Map<string, string>} */
  const titles = new Map();
  for (const width of WIDTHS) {
    for (const theme of THEMES) {
      const context = await openContext(browser, { width, theme });
      const page = await context.newPage();
      const errors = collectErrors(page);
      for (const language of LANGUAGES) {
        for (const route of [...ROUTES, UNKNOWN_PATH]) {
          const where = `${route} at ${width}px, ${language}, ${theme}`;
          errors.length = 0;
          const response = await page.goto(`${base}${route}?lang=${language}`, {
            waitUntil: "load",
          });
          const served = (await response?.text()) ?? "";
          await page.waitForSelector("main h1");
          await page.waitForLoadState("networkidle");
          const state = await readPage(page);

          expect(state.headings === 1, `${where}: expected one h1, found ${state.headings}`);
          expect(
            state.scrollWidth <= state.clientWidth,
            `${where}: horizontal overflow (${state.scrollWidth}px wide in ${state.clientWidth}px)`,
          );
          expect(state.lang === language, `${where}: <html lang> is "${state.lang}"`);
          expect(state.theme === theme, `${where}: theme is "${state.theme}"`);
          expect(errors.length === 0, `${where}: console errors: ${errors.join(" | ")}`);
          await checkLayout(page, route, where);

          const expectedStatus = route === UNKNOWN_PATH ? 404 : 200;
          expect(
            response?.status() === expectedStatus,
            `${where}: status ${response?.status()}, expected ${expectedStatus}`,
          );
          // The file served must already be the page's own, before any script runs.
          if (language === PRERENDERED_LANGUAGE) {
            expect(
              served.includes(`<title>${escapeHtml(state.title)}</title>`),
              `${where}: the HTML served does not carry the title "${state.title}"`,
            );
          }

          if (route === UNKNOWN_PATH) {
            expect(state.robots.startsWith("noindex"), `${where}: robots is "${state.robots}"`);
            expect(state.canonical === null, `${where}: canonical should be absent`);
          } else {
            const expected = `${SITE_ORIGIN}${route}`;
            expect(state.canonical === expected, `${where}: canonical is "${state.canonical}"`);
            const key = `${language} ${state.title}`;
            const other = titles.get(key);
            expect(
              other === undefined || other === route,
              `${where}: title "${state.title}" is also the title of ${other}`,
            );
            titles.set(key, route);
          }
        }
      }
      await context.close();
    }
  }
}

/**
 * After a link to another page, the new page starts at the top.
 * @param {Browser} browser
 * @param {string} base
 */
async function checkScrollAfterNavigation(browser, base) {
  const context = await openContext(browser, { width: DESKTOP_WIDTH });
  const page = await context.newPage();
  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const before = await page.evaluate(() => window.scrollY);
  expect(before > 0, "scroll after navigation: the home page did not scroll, nothing to test");

  await page.click(`header nav a[href="${SAMPLE_PAGE}"]`);
  await page.waitForFunction((path) => window.location.pathname === path, SAMPLE_PAGE);
  await page.waitForTimeout(SCROLL_RESET_MS);
  const after = await page.evaluate(() => window.scrollY);
  expect(after === 0, `scroll after navigation: scrollY is ${after} on ${SAMPLE_PAGE}, expected 0`);
  await context.close();
}

/**
 * The logo closes the mobile menu and releases the page behind it.
 * @param {Browser} browser
 * @param {string} base
 */
async function checkMobileMenu(browser, base) {
  const context = await openContext(browser, { width: MOBILE_WIDTH });
  const page = await context.newPage();
  await page.goto(`${base}${SAMPLE_PAGE}`, { waitUntil: "networkidle" });

  await page.click(MENU_TOGGLE);
  const open = await page.evaluate((toggle) => ({
    expanded: document.querySelector(toggle)?.getAttribute("aria-expanded"),
    mainInert: document.querySelector("main")?.inert,
  }), MENU_TOGGLE);
  expect(open.expanded === "true", "mobile menu: the toggle did not open the menu");
  expect(open.mainInert === true, "mobile menu: main is not inert while the menu is open");

  await page.click('header a[href="/"]');
  await page.waitForFunction(() => window.location.pathname === "/");
  await page.waitForSelector("main h1");
  const closed = await page.evaluate((toggle) => ({
    expanded: document.querySelector(toggle)?.getAttribute("aria-expanded"),
    mainInert: document.querySelector("main")?.inert,
    bodyOverflow: document.body.style.overflow,
  }), MENU_TOGGLE);
  expect(closed.expanded === "false", "mobile menu: still open after a click on the logo");
  expect(closed.mainInert === false, "mobile menu: main is still inert after a click on the logo");
  expect(
    closed.bodyOverflow !== "hidden",
    "mobile menu: the page is still scroll-locked after a click on the logo",
  );

  // Back with the menu open must not leave it over the previous page.
  await page.click(MENU_TOGGLE);
  await page.click(`#mobile-menu a[href="${SAMPLE_PAGE}"]`);
  await page.waitForFunction((path) => window.location.pathname === path, SAMPLE_PAGE);
  await page.click(MENU_TOGGLE);
  await page.goBack();
  await waitForRoute(page, HOME_PAGE);
  const afterBack = await page.evaluate((toggle) => ({
    expanded: document.querySelector(toggle)?.getAttribute("aria-expanded"),
    mainInert: document.querySelector("main")?.inert,
  }), MENU_TOGGLE);
  expect(afterBack.expanded === "false", "mobile menu: still open after the browser's Back");
  expect(afterBack.mainInert === false, "mobile menu: main is still inert after Back");

  // Nor may it come back on a return to the page it was opened on, by the
  // browser's Forward or by a link.
  /** @param {string} how */
  const expectClosedOnReturn = async (how) => {
    await waitForRoute(page, SAMPLE_PAGE);
    const state = await page.evaluate((toggle) => ({
      expanded: document.querySelector(toggle)?.getAttribute("aria-expanded"),
      mainInert: document.querySelector("main")?.inert,
    }), MENU_TOGGLE);
    expect(
      state.expanded === "false" && state.mainInert === false,
      `mobile menu: open again after a return to ${SAMPLE_PAGE} by ${how}`,
    );
  };
  // Opens the menu whatever the step before found, so each step is judged
  // on its own.
  const ensureMenuOpen = async () => {
    if ((await page.getAttribute(MENU_TOGGLE, "aria-expanded")) !== "true") {
      await page.click(MENU_TOGGLE);
    }
  };
  await page.click(`footer a[href="${SAMPLE_PAGE}"]`);
  await expectClosedOnReturn("a link");
  await ensureMenuOpen();
  await page.goBack();
  await waitForRoute(page, HOME_PAGE);
  await page.goForward();
  await expectClosedOnReturn("Forward");

  // The theme row of the menu names the action, in the same words as the
  // button beside it, and both change with the theme.
  await ensureMenuOpen();
  /** @returns {Promise<{ row: string, button: string | null }>} */
  const readThemeRow = () =>
    page.evaluate((selector) => {
      const row = document.querySelector(selector);
      return {
        row: row?.textContent?.trim() ?? "",
        button: row?.querySelector("button")?.getAttribute("aria-label") ?? null,
      };
    }, MENU_THEME_ROW);
  const themeBefore = await readThemeRow();
  expect(
    themeBefore.row !== "" && themeBefore.row === themeBefore.button,
    `mobile menu: the theme row reads "${themeBefore.row}", its button "${themeBefore.button}"`,
  );
  await page.click(`${MENU_THEME_ROW} button`);
  const themeAfter = await readThemeRow();
  expect(
    themeAfter.row === themeAfter.button && themeAfter.row !== themeBefore.row,
    `mobile menu: after the switch the theme row reads "${themeAfter.row}", its button "${themeAfter.button}"`,
  );
  await context.close();
}

/**
 * A language chosen with the switch survives a reload, also when the page
 * was opened with ?lang= in its address.
 * @param {Browser} browser
 * @param {string} base
 */
async function checkLanguageSwitch(browser, base) {
  const context = await openContext(browser, { width: DESKTOP_WIDTH });
  const page = await context.newPage();
  await page.goto(`${base}${SAMPLE_PAGE}?lang=${OTHER_LANGUAGE}`, { waitUntil: "networkidle" });
  await page.click(LANGUAGE_TOGGLE);
  await page.waitForFunction((lang) => document.documentElement.lang === lang, PRERENDERED_LANGUAGE);
  const search = await page.evaluate(() => window.location.search);
  expect(search === "", `language switch: the address still carries "${search}"`);
  await page.reload({ waitUntil: "networkidle" });
  const lang = await page.evaluate(() => document.documentElement.lang);
  expect(
    lang === PRERENDERED_LANGUAGE,
    `language switch: after a reload the language is "${lang}", expected "${PRERENDERED_LANGUAGE}"`,
  );
  await context.close();
}

/**
 * A link whose fragment is not valid percent-encoding still shows the page.
 * @param {Browser} browser
 * @param {string} base
 */
async function checkMalformedHash(browser, base) {
  const context = await openContext(browser, { width: DESKTOP_WIDTH });
  const page = await context.newPage();
  const errors = collectErrors(page);
  await page.goto(`${base}/${MALFORMED_HASH}`, { waitUntil: "networkidle" });
  const rendered = await page
    .waitForSelector("main h1")
    .then(() => true)
    .catch(() => false);
  expect(rendered, "malformed hash: the page did not render");
  expect(errors.length === 0, `malformed hash: errors: ${errors.join(" | ")}`);
  await context.close();
}

/**
 * With a larger default font size, on every route and in both languages,
 * the header controls stay on screen and no word widens the page.
 * @param {Browser} browser
 * @param {string} base
 */
async function checkLargeDefaultFont(browser, base) {
  for (const width of NARROW_WIDTHS) {
    const context = await openContext(browser, { width });
    const page = await context.newPage();
    const session = await context.newCDPSession(page);
    await session.send("Page.setFontSizes", { fontSizes: { standard: LARGE_FONT_PX } });
    for (const language of LANGUAGES) {
      for (const route of [...ROUTES, UNKNOWN_PATH]) {
        const where = `large font: ${route} at ${width}px, ${language}`;
        await page.goto(`${base}${route}?lang=${language}`, { waitUntil: "networkidle" });
        await page.waitForSelector("main h1");
        const state = await page.evaluate((toggle) => ({
          rootFont: Number.parseFloat(getComputedStyle(document.documentElement).fontSize),
          toggleRight: document.querySelector(toggle)?.getBoundingClientRect().right ?? Infinity,
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          widest: Math.max(...[...document.querySelectorAll("main a, main button")].map(
            (element) => element.getBoundingClientRect().right,
          )),
        }), MENU_TOGGLE);
        expect(
          state.rootFont === LARGE_FONT_PX,
          `${where}: the default font size is ${state.rootFont}px, the test did not take effect`,
        );
        expect(
          state.toggleRight <= state.clientWidth,
          `${where}: the menu button ends at ${state.toggleRight}px in a ${state.clientWidth}px viewport`,
        );
        expect(
          state.widest <= state.clientWidth && state.scrollWidth <= state.clientWidth,
          `${where}: content reaches ${Math.max(state.widest, state.scrollWidth)}px in a ${state.clientWidth}px viewport`,
        );
      }
    }
    await context.close();
  }
}

/**
 * An empty contact form shows its errors and opens nothing.
 * @param {Browser} browser
 * @param {string} base
 */
async function checkContactForm(browser, base) {
  const context = await openContext(browser, { width: DESKTOP_WIDTH });
  const page = await context.newPage();
  await page.goto(`${base}${CONTACT_PAGE}`, { waitUntil: "networkidle" });
  let newTabs = 0;
  context.on("page", () => {
    newTabs += 1;
  });
  await page.click('main form button[type="submit"]');
  await page.waitForTimeout(POPUP_WAIT_MS);

  const state = await page.evaluate(() => {
    const invalid = [...document.querySelectorAll('main form [aria-invalid="true"]')];
    return {
      invalid: invalid.length,
      described: invalid.every((field) => {
        const id = field.getAttribute("aria-describedby");
        return Boolean(id && id.split(" ").some((part) => document.getElementById(part)?.textContent));
      }),
      focusOnFirst: invalid.length > 0 && document.activeElement === invalid[0],
    };
  });
  expect(state.invalid === 2, `contact form: expected 2 invalid fields, found ${state.invalid}`);
  expect(state.described, "contact form: an invalid field has no error text");
  expect(state.focusOnFirst, "contact form: focus is not on the first invalid field");
  expect(newTabs === 0, "contact form: an empty form opened another tab");

  // A double click on a filled form opens one tab, not two.
  await stubWindowOpen(page);
  await page.fill('main form [name="contact"]', "nome@azienda.it");
  await page.fill('main form [name="objective"]', "Prova");
  await page.dblclick('main form button[type="submit"]');
  await page.waitForTimeout(POPUP_WAIT_MS);
  const opened = await countOpenedTabs(page);
  expect(opened === 1, `contact form: a double click opened ${opened} tabs, expected 1`);
  await context.close();
}

/**
 * Replaces window.open with a counter, so a form can be submitted without
 * a new tab. Read the count with `countOpenedTabs`.
 * @param {Page} page
 */
function stubWindowOpen(page) {
  return page.evaluate(() => {
    const counter = { opened: 0 };
    Object.assign(window, { smokeTabs: counter });
    window.open = () => {
      counter.opened += 1;
      return window;
    };
  });
}

/**
 * @param {Page} page
 * @returns {Promise<number | undefined>}
 */
function countOpenedTabs(page) {
  return page.evaluate(
    () => /** @type {{ smokeTabs?: { opened: number } }} */ (window).smokeTabs?.opened,
  );
}

/**
 * The PayPal form refuses an amount that is not a number, and accepts the
 * corrected one even when it follows at once.
 * @param {Browser} browser
 * @param {string} base
 */
async function checkPayPalForm(browser, base) {
  const context = await openContext(browser, { width: DESKTOP_WIDTH });
  const page = await context.newPage();
  await page.goto(`${base}${SUPPORT_PAGE}`, { waitUntil: "networkidle" });
  await stubWindowOpen(page);

  await page.fill(PAYPAL_AMOUNT, "abc");
  await page.press(PAYPAL_AMOUNT, "Enter");
  const refused = await page.getAttribute(PAYPAL_AMOUNT, "aria-invalid");
  expect(refused === "true", "PayPal form: an amount that is not a number was not refused");
  expect((await countOpenedTabs(page)) === 0, "PayPal form: a refused amount opened a tab");

  await page.fill(PAYPAL_AMOUNT, "10");
  await page.press(PAYPAL_AMOUNT, "Enter");
  await page.press(PAYPAL_AMOUNT, "Enter");
  await page.waitForTimeout(POPUP_WAIT_MS);
  const opened = await countOpenedTabs(page);
  expect(
    opened === 1,
    `PayPal form: a corrected amount sent twice right after a refused one opened ${opened} tabs, expected 1`,
  );
  await context.close();
}

/**
 * Opens the sample page from the home page while its script cannot be
 * loaded, and waits for the error message. The one automatic reload of
 * src/lib/chunkReload.ts is marked as already made, as it is after a drop
 * longer than a moment: without that the test would race with the reload
 * and could reach the page through a new document.
 * @param {Browser} browser
 * @param {string} base
 * @param {RegExp} chunk  Matches the file name of the page's script.
 */
async function openWithBlockedChunk(browser, base, chunk) {
  const context = await openContext(browser, { width: DESKTOP_WIDTH });
  await context.route(chunk, (route) => route.abort());
  const page = await context.newPage();
  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  await page.evaluate((key) => window.sessionStorage.setItem(key, "1"), CHUNK_RELOAD_KEY);
  await page.click(`header nav a[href="${SAMPLE_PAGE}"]`);
  const alert = await page
    .waitForSelector('main [role="alert"]')
    .then(() => true)
    .catch(() => false);
  return { context, page, alert };
}

/**
 * True when the sample page comes on screen, without the error message.
 * @param {Page} page
 */
function samplePageLoaded(page) {
  return waitForRoute(page, SAMPLE_PAGE)
    .then(() => true)
    .catch(() => false);
}

/**
 * When a page's script cannot be loaded, the header and an error message
 * are still there. Once the script can be loaded again the page appears on
 * the next visit, or with the button of the message, without a full reload.
 * @param {Browser} browser
 * @param {string} base
 * @param {string} chunkPattern  Matches the file name of the page's script.
 */
async function checkBlockedChunk(browser, base, chunkPattern) {
  const chunk = new RegExp(chunkPattern);

  const visit = await openWithBlockedChunk(browser, base, chunk);
  expect(visit.alert, "blocked chunk: no error message was shown in main");
  expect(await visit.page.isVisible("header"), "blocked chunk: the header is not visible");
  expect(
    await visit.page.isVisible(`header nav a[href="${CONTACT_PAGE}"]`),
    "blocked chunk: the navigation is not usable",
  );
  await visit.context.unroute(chunk);
  await visit.page.click(`header nav a[href="${CONTACT_PAGE}"]`);
  await waitForRoute(visit.page, CONTACT_PAGE);
  // From here on a new document would lose this mark.
  await visit.page.evaluate(() => Object.assign(window, { smokeSameDocument: true }));
  await visit.page.click(`header nav a[href="${SAMPLE_PAGE}"]`);
  expect(
    await samplePageLoaded(visit.page),
    `blocked chunk: ${SAMPLE_PAGE} still shows the error on the next visit, with its script available again`,
  );
  expect(
    await visit.page.evaluate(() => "smokeSameDocument" in window),
    "blocked chunk: the next visit needed a full reload",
  );
  await visit.context.close();

  const retry = await openWithBlockedChunk(browser, base, chunk);
  expect(retry.alert, "blocked chunk: no error message was shown before the retry");
  await retry.context.unroute(chunk);
  await retry.page.evaluate(() => Object.assign(window, { smokeSameDocument: true }));
  await retry.page.click('main [role="alert"] button');
  expect(
    await samplePageLoaded(retry.page),
    "blocked chunk: the button of the error message did not load the page",
  );
  expect(
    await retry.page.evaluate(() => "smokeSameDocument" in window),
    "blocked chunk: the button of the error message reloaded the whole document",
  );
  await retry.context.close();
}

// ---------------------------------------------------------------------------

if (!existsSync(join(OUT_DIR, "index.html"))) {
  console.error(`smoke: ${OUT_DIR} has no index.html. Run "npm run build" first.`);
  process.exit(1);
}

const server = await preview({
  root: ROOT,
  logLevel: "error",
  build: { outDir: OUT_DIR },
  preview: { port: PORT, strictPort: true, host: HOST },
});
const base = `http://${HOST}:${PORT}`;
const browser = await chromium.launch({ channel: "chrome", headless: true });

const samplePageSource = parseRouter(readFileSync(join(ROOT, "src", "router.tsx"), "utf-8")).find(
  (entry) => entry.path === SAMPLE_PAGE,
)?.source;
if (!samplePageSource) throw new Error(`smoke: the router has no ${SAMPLE_PAGE} route`);
const samplePageName = samplePageSource.replace(/^.*\/|\.tsx$/g, "");

expect(
  !existsSync(join(OUT_DIR, ARCHIVED_ASSETS)),
  `build: ${ARCHIVED_ASSETS}/ is in the output; the archived renders must stay out of public/`,
);

try {
  await checkPageMatrix(browser, base);
  await checkScrollAfterNavigation(browser, base);
  await checkMobileMenu(browser, base);
  await checkLanguageSwitch(browser, base);
  await checkMalformedHash(browser, base);
  await checkLargeDefaultFont(browser, base);
  await checkContactForm(browser, base);
  await checkPayPalForm(browser, base);
  await checkBlockedChunk(browser, base, `/static/${samplePageName}-[^/]+\\.js`);
} finally {
  await browser.close();
  await new Promise((done) => server.httpServer.close(done));
}

if (failures.length > 0) {
  console.error(`smoke: ${failures.length} of ${checksRun} checks failed\n`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}
console.log(
  `smoke: ${checksRun} checks passed (${ROUTES.length} routes and a 404, ${WIDTHS.join("/")} px, ${LANGUAGES.join("/")}, ${THEMES.join("/")}).`,
);
