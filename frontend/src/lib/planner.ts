import type {
  Listing,
  ListingCategory,
  ListingHospital,
  PlannerEstimateInput,
} from "./types";

export const CATEGORY_ORDER: ListingCategory[] = ["stay", "food", "transport"];

export const CATEGORY_DETAILS: Record<
  ListingCategory,
  {
    chooseLabel: string;
    customLabel: string;
    rateLabel: string;
    help: string;
  }
> = {
  stay: {
    chooseLabel: "Place to stay",
    customLabel: "Your own rate per night (₹)",
    rateLabel: "per night",
    help: "One room for the family.",
  },
  food: {
    chooseLabel: "Where you'll eat",
    customLabel: "Your own rate per meal (₹)",
    rateLabel: "per meal",
    help: "Meals are counted per person, per day.",
  },
  transport: {
    chooseLabel: "How you'll get around",
    customLabel: "Your own rate per trip (₹)",
    rateLabel: "per trip",
    help: "Trips are counted in total, not per day.",
  },
};

export type TripField = "nights" | "people" | "mealsPerDay" | "trips";

export const TRIP_FIELDS: {
  id: TripField;
  label: string;
  min: number;
  max: number;
}[] = [
  { id: "nights", label: "Nights", min: 1, max: 60 },
  { id: "people", label: "People", min: 1, max: 20 },
  { id: "mealsPerDay", label: "Meals / day", min: 1, max: 6 },
  { id: "trips", label: "Trips", min: 0, max: 20 },
];

export function listingRate(listing: Listing): number | undefined {
  if (listing.category === "stay") return listing.costPerNight;
  if (listing.category === "food") return listing.costPerMeal;
  return listing.costPerTrip;
}

export function pickDefault(
  listings: Listing[],
  hospital: ListingHospital,
  category: ListingCategory,
): string {
  const options = listings.filter(
    (listing) =>
      listing.category === category && listing.hospitals.includes(hospital),
  );
  if (options.length === 0) return "";

  // An ambulance is for emergencies, not a routine trip, so prefer another
  // transport option. For food, prefer options open to relatives too, since
  // the estimate covers the family, not only the patient.
  const suitable =
    category === "transport"
      ? options.filter((listing) => listing.providerType !== "ambulance")
      : category === "food"
        ? options.filter((listing) =>
            /relative|famil|caregiver|visitor/i.test(listing.whoFor ?? ""),
          )
        : options;
  const pool = suitable.length > 0 ? suitable : options;

  const priced = pool.filter(
    (listing) => listingRate(listing) !== undefined,
  );
  const candidates = priced.length > 0 ? priced : pool;

  return [...candidates].sort(
    (a, b) =>
      (listingRate(a) ?? Number.POSITIVE_INFINITY) -
      (listingRate(b) ?? Number.POSITIVE_INFINITY),
  )[0].slug;
}

export function defaultChoices(
  listings: Listing[],
  hospital: ListingHospital,
): Record<ListingCategory, string> {
  return {
    stay: pickDefault(listings, hospital, "stay"),
    food: pickDefault(listings, hospital, "food"),
    transport: pickDefault(listings, hospital, "transport"),
  };
}

export function parseCustomRate(value: string): number | null | undefined {
  if (value.trim() === "") return undefined;
  const rate = Number(value);
  if (!Number.isFinite(rate) || rate < 0) return null;
  return rate;
}

export function chosenRate(
  slug: string,
  rate: number | null | undefined,
): number | undefined {
  if (!slug || rate === null || rate === undefined) return undefined;
  return rate;
}

export function plural(
  count: number,
  singular: string,
  pluralForm?: string,
): string {
  if (count === 1) return singular;
  return pluralForm ?? `${singular}s`;
}

export type PlannerValidationResult =
  | { ok: true; payload: PlannerEstimateInput }
  | { ok: false; error: string };

export function validatePlannerForm(params: {
  hospital: ListingHospital;
  trip: Record<TripField, string>;
  choices: Record<ListingCategory, string>;
  customRates: Record<ListingCategory, string>;
}): PlannerValidationResult {
  const numbers = {
    nights: Number(params.trip.nights),
    people: Number(params.trip.people),
    mealsPerDay: Number(params.trip.mealsPerDay),
    trips: Number(params.trip.trips),
  };

  for (const field of TRIP_FIELDS) {
    const value = numbers[field.id];
    if (!Number.isInteger(value) || value < field.min || value > field.max) {
      return {
        ok: false,
        error: `${field.label} must be a whole number between ${field.min} and ${field.max}.`,
      };
    }
  }

  if (!params.choices.stay && !params.choices.food && !params.choices.transport) {
    return {
      ok: false,
      error: "Choose at least one stay, food or transport option.",
    };
  }

  const custom = {
    stay: parseCustomRate(params.customRates.stay),
    food: parseCustomRate(params.customRates.food),
    transport: parseCustomRate(params.customRates.transport),
  };
  if (
    [custom.stay, custom.food, custom.transport].some((rate) => rate === null)
  ) {
    return {
      ok: false,
      error: "Your own rates must be zero or more.",
    };
  }

  return {
    ok: true,
    payload: {
      hospital: params.hospital,
      ...numbers,
      staySlug: params.choices.stay || undefined,
      foodSlug: params.choices.food || undefined,
      transportSlug: params.choices.transport || undefined,
      customStayPerNight: chosenRate(params.choices.stay, custom.stay),
      customFoodPerMeal: chosenRate(params.choices.food, custom.food),
      customTransportPerTrip: chosenRate(
        params.choices.transport,
        custom.transport,
      ),
    },
  };
}
