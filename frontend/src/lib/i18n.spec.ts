import { describe, expect, it } from "vitest";
import { LOCALES, isLocale, messages, translate, type MessageKey } from "./i18n";

describe("i18n", () => {
  it("has non-empty translations for every key in every locale", () => {
    const keys = Object.keys(messages.en) as MessageKey[];
    expect(keys.length).toBeGreaterThan(0);

    for (const locale of LOCALES) {
      for (const key of keys) {
        expect(messages[locale][key]).toBeTruthy();
      }
    }
  });

  it("interpolates template variables and validates locale codes", () => {
    expect(
      translate("en", "home.cta", { hospital: "Sassoon" }),
    ).toBe("Find support near Sassoon");
    expect(
      translate("en", "journey.progress", { done: 2, total: 4 }),
    ).toBe("2 of 4 steps done");

    expect(isLocale("en")).toBe(true);
    expect(isLocale("hi")).toBe(true);
    expect(isLocale("mr")).toBe(true);
    expect(isLocale("fr")).toBe(false);
    expect(isLocale(null)).toBe(false);
  });
});
