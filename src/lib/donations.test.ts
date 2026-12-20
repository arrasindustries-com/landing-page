import { describe, expect, it } from "vitest";
import { SITE } from "@/config/site";
import {
  buildPayPalUrl,
  buildWalletDeepLink,
  defaultNetwork,
  findNetwork,
  isSameChain,
  normalizeAmount,
  parseEther,
  toHexValue,
} from "./donations";

describe("parseEther", () => {
  it("converts decimal amounts to wei, with a point or a comma", () => {
    expect(parseEther("1")).toBe(10n ** 18n);
    expect(parseEther("0.05")).toBe(5n * 10n ** 16n);
    expect(parseEther("0,05")).toBe(5n * 10n ** 16n);
    expect(parseEther(" 0,5 ")).toBe(5n * 10n ** 17n);
  });

  it("keeps all 18 decimals without rounding and refuses a 19th", () => {
    expect(parseEther("0.000000000000000001")).toBe(1n);
    expect(parseEther("123.456789012345678901")).toBe(123456789012345678901n);
    expect(parseEther("0.0000000000000000001")).toBeNull();
  });

  it("rejects zero, so a caller never proposes an empty transfer", () => {
    expect(parseEther("0")).toBeNull();
    expect(parseEther("0.000")).toBeNull();
  });

  it.each(["", "   ", "abc", "-1", "1e3", "1.2.3", "1,2,3", ".5", "5.", "0x10"])(
    "rejects %j",
    (value) => {
      expect(parseEther(value)).toBeNull();
    },
  );
});

describe("normalizeAmount", () => {
  it("writes two decimals with a point", () => {
    expect(normalizeAmount("10")).toBe("10.00");
    expect(normalizeAmount("2,5")).toBe("2.50");
    expect(normalizeAmount("12.34")).toBe("12.34");
    expect(normalizeAmount("007")).toBe("7.00");
    expect(normalizeAmount("0.01")).toBe("0.01");
  });

  it("never rounds: a third decimal is refused, not changed", () => {
    expect(normalizeAmount("12.345")).toBeNull();
    expect(normalizeAmount("10.555")).toBeNull();
    expect(normalizeAmount("0.005")).toBeNull();
    expect(normalizeAmount("0.001")).toBeNull();
  });

  it("rejects zero", () => {
    expect(normalizeAmount("0")).toBeNull();
    expect(normalizeAmount("0,00")).toBeNull();
  });

  it("accepts the limit and nothing above it", () => {
    expect(normalizeAmount("500", 500)).toBe("500.00");
    expect(normalizeAmount("500.01", 500)).toBeNull();
    expect(normalizeAmount("501", 500)).toBeNull();
    expect(normalizeAmount(String(SITE.donations.paypalMaxAmount))).not.toBeNull();
  });

  // Number.toFixed switches to exponent notation at 1e21 and floats lose
  // digits long before: none of these may reach the PayPal link.
  it.each([
    "1000000000000000000000",
    "999999999999999999999999",
    "12345678901234567.89",
    "100000000000000000000",
  ])("rejects the oversized amount %j", (value) => {
    expect(normalizeAmount(value)).toBeNull();
  });

  it.each(["", "abc", "-5", "1e3", "10 EUR"])("rejects %j", (value) => {
    expect(normalizeAmount(value)).toBeNull();
  });
});

describe("buildPayPalUrl", () => {
  it("appends amount and currency to a PayPal.me page as one path segment", () => {
    expect(buildPayPalUrl("https://www.paypal.me/Example", "12.50", "EUR")).toBe(
      "https://www.paypal.me/Example/12.50EUR",
    );
    expect(buildPayPalUrl("https://paypal.me/Example/", "5.00", "EUR")).toBe(
      "https://paypal.me/Example/5.00EUR",
    );
  });

  it("adds query parameters to a paypal.com link without replacing existing ones", () => {
    const url = new URL(
      buildPayPalUrl("https://www.paypal.com/donate?hosted_button_id=X&amount=1.00", "9.00", "EUR") ?? "",
    );
    expect(url.searchParams.get("hosted_button_id")).toBe("X");
    expect(url.searchParams.get("amount")).toBe("1.00");
    expect(url.searchParams.get("currency_code")).toBe("EUR");
  });

  it.each([
    "http://www.paypal.me/Example",
    "https://paypal.me.example.org/Example",
    "https://notpaypal.com/donate",
    "javascript:alert(1)",
    "not a url",
  ])("rejects %j", (base) => {
    expect(buildPayPalUrl(base, "10.00", "EUR")).toBeNull();
  });
});

describe("donation config", () => {
  it("sends wallet donations to the first listed address", () => {
    expect(SITE.donations.evmAddress).toBe(SITE.donations.wallets[0]?.address);
  });

  it("has a default network", () => {
    expect(defaultNetwork().id).toBe(SITE.donations.networks[0]?.id);
    expect(findNetwork("no-such-network")).toBe(defaultNetwork());
  });
});

describe("isSameChain", () => {
  it("compares chain ids as numbers", () => {
    expect(isSameChain("0x89", "0x89")).toBe(true);
    expect(isSameChain("0x0089", "0x89")).toBe(true);
    expect(isSameChain("0xA4B1", "0xa4b1")).toBe(true);
    expect(isSameChain("0x1", "0x89")).toBe(false);
  });

  it("is false when a value is not a number", () => {
    expect(isSameChain("", "")).toBe(false);
    expect(isSameChain("polygon", "polygon")).toBe(false);
  });
});

describe("toHexValue and buildWalletDeepLink", () => {
  it("writes wei as 0x-prefixed hexadecimal", () => {
    expect(toHexValue(5n * 10n ** 17n)).toBe("0x6f05b59d3b20000");
  });

  it("drops the scheme of the page address", () => {
    expect(buildWalletDeepLink("https://wallet.example/dapp/", "https://site.example/support")).toBe(
      "https://wallet.example/dapp/site.example/support",
    );
  });
});
