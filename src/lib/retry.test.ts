import { afterEach, describe, expect, it, vi } from "vitest";
import { createRenewable, createRepeatGuard, nextReloadStep, retryOnce } from "./retry";

describe("retryOnce", () => {
  afterEach(() => vi.useRealTimers());

  it("does not call the loader again when the first attempt succeeds", async () => {
    const load = vi.fn().mockResolvedValue("page");
    await expect(retryOnce(load, 10)()).resolves.toBe("page");
    expect(load).toHaveBeenCalledTimes(1);
  });

  it("tries a second time after the pause, not before", async () => {
    vi.useFakeTimers();
    const load = vi.fn().mockRejectedValueOnce(new Error("offline")).mockResolvedValue("page");
    const result = retryOnce(load, 1500)();
    await vi.advanceTimersByTimeAsync(1499);
    expect(load).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    await expect(result).resolves.toBe("page");
    expect(load).toHaveBeenCalledTimes(2);
  });

  it("fails with the second error when both attempts fail", async () => {
    vi.useFakeTimers();
    const load = vi
      .fn()
      .mockRejectedValueOnce(new Error("first"))
      .mockRejectedValueOnce(new Error("second"));
    const result = retryOnce(load, 5)();
    const outcome = expect(result).rejects.toThrow("second");
    await vi.advanceTimersByTimeAsync(5);
    await outcome;
    expect(load).toHaveBeenCalledTimes(2);
  });
});

describe("createRenewable", () => {
  /** Stands for React.lazy: an object that remembers its loader. */
  const build = (load: () => Promise<string>) => ({ load });

  it("keeps the same value while the loader succeeds, renew included", async () => {
    const page = createRenewable(() => Promise.resolve("page"), build);
    const first = page.current();
    await expect(first.load()).resolves.toBe("page");
    page.renew();
    expect(page.current()).toBe(first);
  });

  it("keeps the failed value until renew, so the error can be shown", async () => {
    const load = vi.fn().mockRejectedValue(new Error("offline"));
    const page = createRenewable<string, ReturnType<typeof build>>(load, build);
    const failed = page.current();
    await expect(failed.load()).rejects.toThrow("offline");
    expect(page.current()).toBe(failed);
  });

  it("builds a new value on renew after a failure, and the new one loads again", async () => {
    const load = vi.fn().mockRejectedValueOnce(new Error("offline")).mockResolvedValue("page");
    const page = createRenewable<string, ReturnType<typeof build>>(load, build);
    const failed = page.current();
    await expect(failed.load()).rejects.toThrow("offline");
    page.renew();
    const renewed = page.current();
    expect(renewed).not.toBe(failed);
    await expect(renewed.load()).resolves.toBe("page");
    page.renew();
    expect(page.current()).toBe(renewed);
    expect(load).toHaveBeenCalledTimes(2);
  });

  it("renews after every failure, not only the first", async () => {
    const load = vi.fn().mockRejectedValue(new Error("offline"));
    const page = createRenewable<string, ReturnType<typeof build>>(load, build);
    await expect(page.current().load()).rejects.toThrow("offline");
    page.renew();
    const second = page.current();
    await expect(second.load()).rejects.toThrow("offline");
    page.renew();
    expect(page.current()).not.toBe(second);
  });
});

describe("nextReloadStep", () => {
  it("retries in place first, then reloads the document when online", () => {
    expect(nextReloadStep(false, true)).toBe("retry");
    expect(nextReloadStep(true, true)).toBe("reload");
  });

  it("never reloads the document offline", () => {
    expect(nextReloadStep(false, false)).toBe("retry");
    expect(nextReloadStep(true, false)).toBe("retry");
  });
});

describe("createRepeatGuard", () => {
  it("refuses a second call inside the window and accepts one after it", () => {
    let time = 1000;
    const accept = createRepeatGuard(1000, () => time);
    expect(accept()).toBe(true);
    time = 1400;
    expect(accept()).toBe(false);
    time = 1999;
    expect(accept()).toBe(false);
    time = 2000;
    expect(accept()).toBe(true);
  });
});
