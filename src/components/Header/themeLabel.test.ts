import { describe, expect, it } from "vitest";
import { translations } from "@/lib/translations";
import { themeToggleLabel } from "./themeLabel";

describe("themeToggleLabel", () => {
  it("names the theme the button switches to, in both languages", () => {
    for (const { header } of Object.values(translations)) {
      expect(themeToggleLabel("light", header)).toBe(header.switchToDarkTheme);
      expect(themeToggleLabel("dark", header)).toBe(header.switchToLightTheme);
      expect(header.switchToDarkTheme).not.toBe(header.switchToLightTheme);
    }
  });
});
