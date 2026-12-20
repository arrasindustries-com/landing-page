// @ts-check
/**
 * Checks on the files under public/ that the application names by hand.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { THEME_STORAGE_KEY } from "../../src/config/storageKeys.ts";
import { team } from "../../src/lib/team.ts";

const PUBLIC = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "public");

describe("files under public/", () => {
  it("theme-init.js reads the theme under the application's storage key", () => {
    expect(readFileSync(join(PUBLIC, "theme-init.js"), "utf-8")).toContain(
      `"${THEME_STORAGE_KEY}"`,
    );
  });

  it.each(team.flatMap((person) => [person.portrait, person.portraitSmall, person.thumb]))(
    "%s exists",
    (path) => {
      expect(existsSync(join(PUBLIC, path))).toBe(true);
    },
  );

  it("does not ship the archived renders", () => {
    expect(existsSync(join(PUBLIC, "assets"))).toBe(false);
  });
});
