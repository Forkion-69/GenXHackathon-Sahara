import { describe, expect, it } from "vitest";
import {
  defaultChoices,
  listingRate,
  parseCustomRate,
  pickDefault,
  plural,
  validatePlannerForm,
} from "./planner";
import type { Listing } from "./types";

function makeListing(overrides: Partial<Listing> = {}): Listing {
  return {
    slug: "test-stay",
    name: "Test Stay",
    category: "stay",
    providerType: "dharamshala",
    hospitals: ["sassoon"],
    summary: "Near hospital",
    description: "Details",
    source: { label: "Test source" },
    lastCheckedAt: "2026-12-06T00:00:00.000Z",
    reviews: [],
    isSample: false,
    ...overrides,
  };
}

describe("planner helpers", () => {
  it("reads category-specific rates", () => {
    expect(listingRate(makeListing({ category: "stay", costPerNight: 200 }))).toBe(200);
    expect(listingRate(makeListing({ category: "food", costPerMeal: 30 }))).toBe(30);
    expect(listingRate(makeListing({ category: "transport", costPerTrip: 50 }))).toBe(50);
  });

  it("avoids emergency ambulance and patient-only food as defaults", () => {
    const listings: Listing[] = [
      makeListing({
        slug: "stay-cheap",
        category: "stay",
        costPerNight: 150,
      }),
      makeListing({
        slug: "stay-pricey",
        category: "stay",
        costPerNight: 400,
      }),
      makeListing({
        slug: "patient-free",
        category: "food",
        providerType: "annadan",
        costPerMeal: 0,
        whoFor: "Admitted patients only",
      }),
      makeListing({
        slug: "family-canteen",
        category: "food",
        providerType: "canteen",
        costPerMeal: 30,
        whoFor: "Patients and relatives at Sassoon",
      }),
      makeListing({
        slug: "free-108",
        category: "transport",
        providerType: "ambulance",
        costPerTrip: 0,
      }),
      makeListing({
        slug: "shuttle",
        category: "transport",
        providerType: "shuttle",
        costPerTrip: 50,
      }),
    ];

    expect(pickDefault(listings, "sassoon", "stay")).toBe("stay-cheap");
    expect(pickDefault(listings, "sassoon", "food")).toBe("family-canteen");
    expect(pickDefault(listings, "sassoon", "transport")).toBe("shuttle");
    expect(defaultChoices(listings, "sassoon")).toEqual({
      stay: "stay-cheap",
      food: "family-canteen",
      transport: "shuttle",
    });
  });

  it("parses custom rates safely", () => {
    expect(parseCustomRate("")).toBeUndefined();
    expect(parseCustomRate("  ")).toBeUndefined();
    expect(parseCustomRate("0")).toBe(0);
    expect(parseCustomRate("120")).toBe(120);
    expect(parseCustomRate("-5")).toBeNull();
    expect(parseCustomRate("abc")).toBeNull();
  });

  it("validates planner inputs and builds API payload", () => {
    const invalidTrip = validatePlannerForm({
      hospital: "sassoon",
      trip: { nights: "0", people: "2", mealsPerDay: "3", trips: "2" },
      choices: { stay: "stay-cheap", food: "", transport: "" },
      customRates: { stay: "", food: "", transport: "" },
    });
    expect(invalidTrip.ok).toBe(false);

    const noChoices = validatePlannerForm({
      hospital: "sassoon",
      trip: { nights: "3", people: "2", mealsPerDay: "3", trips: "2" },
      choices: { stay: "", food: "", transport: "" },
      customRates: { stay: "", food: "", transport: "" },
    });
    expect(noChoices.ok).toBe(false);

    const valid = validatePlannerForm({
      hospital: "sassoon",
      trip: { nights: "3", people: "2", mealsPerDay: "3", trips: "2" },
      choices: { stay: "stay-cheap", food: "", transport: "shuttle" },
      customRates: { stay: "250", food: "99", transport: "" },
    });
    expect(valid).toEqual({
      ok: true,
      payload: {
        hospital: "sassoon",
        nights: 3,
        people: 2,
        mealsPerDay: 3,
        trips: 2,
        staySlug: "stay-cheap",
        foodSlug: undefined,
        transportSlug: "shuttle",
        customStayPerNight: 250,
        customFoodPerMeal: undefined,
        customTransportPerTrip: undefined,
      },
    });
  });

  it("handles singular and plural forms", () => {
    expect(plural(1, "night")).toBe("night");
    expect(plural(3, "night")).toBe("nights");
    expect(plural(2, "person", "people")).toBe("people");
  });
});
