"use client";

import { useMemo, useState, type FormEvent } from "react";
import { estimateStay } from "@/lib/api";
import {
  CATEGORY_BADGE_STYLES,
  categoryLabel,
} from "@/lib/categories";
import { HOSPITALS } from "@/lib/hospitals";
import { formatINR } from "@/lib/money";
import type {
  Listing,
  ListingCategory,
  ListingHospital,
  PlannerEstimate,
} from "@/lib/types";

const CATEGORY_ORDER: ListingCategory[] = ["stay", "food", "transport"];

const CATEGORY_DETAILS: Record<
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

type TripField = "nights" | "people" | "mealsPerDay" | "trips";

const TRIP_FIELDS: {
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

function listingRate(listing: Listing): number | undefined {
  if (listing.category === "stay") return listing.costPerNight;
  if (listing.category === "food") return listing.costPerMeal;
  return listing.costPerTrip;
}

function pickDefault(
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

function defaultChoices(
  listings: Listing[],
  hospital: ListingHospital,
): Record<ListingCategory, string> {
  return {
    stay: pickDefault(listings, hospital, "stay"),
    food: pickDefault(listings, hospital, "food"),
    transport: pickDefault(listings, hospital, "transport"),
  };
}

function parseCustomRate(value: string): number | null | undefined {
  if (value.trim() === "") return undefined;
  const rate = Number(value);
  if (!Number.isFinite(rate) || rate < 0) return null;
  return rate;
}

function chosenRate(
  slug: string,
  rate: number | null | undefined,
): number | undefined {
  if (!slug || rate === null || rate === undefined) return undefined;
  return rate;
}

function plural(count: number, singular: string, pluralForm?: string): string {
  if (count === 1) return singular;
  return pluralForm ?? `${singular}s`;
}

export default function StayPlanner({
  listings,
  initialHospital,
}: {
  listings: Listing[];
  initialHospital?: ListingHospital;
}) {
  const startingHospital = initialHospital ?? "sassoon";
  const [hospital, setHospital] = useState<ListingHospital>(startingHospital);
  const [choices, setChoices] = useState(() =>
    defaultChoices(listings, startingHospital),
  );
  const [customRates, setCustomRates] = useState<
    Record<ListingCategory, string>
  >({ stay: "", food: "", transport: "" });
  const [trip, setTrip] = useState<Record<TripField, string>>({
    nights: "3",
    people: "2",
    mealsPerDay: "3",
    trips: "2",
  });
  const [estimate, setEstimate] = useState<PlannerEstimate | null>(null);
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [error, setError] = useState("");

  const options = useMemo(() => {
    const grouped: Record<ListingCategory, Listing[]> = {
      stay: [],
      food: [],
      transport: [],
    };
    for (const listing of listings) {
      if (listing.hospitals.includes(hospital)) {
        grouped[listing.category].push(listing);
      }
    }
    return grouped;
  }, [listings, hospital]);

  function clearResult() {
    setEstimate(null);
    setError("");
  }

  function chooseHospital(next: ListingHospital) {
    setHospital(next);
    setChoices(defaultChoices(listings, next));
    setCustomRates({ stay: "", food: "", transport: "" });
    setEstimate(null);
    setError("");

    const url = new URL(window.location.href);
    url.searchParams.set("hospital", next);
    window.history.replaceState(null, "", url);
  }

  function chooseListing(category: ListingCategory, slug: string) {
    setChoices((current) => ({ ...current, [category]: slug }));
    if (!slug) {
      setCustomRates((current) => ({ ...current, [category]: "" }));
    }
    clearResult();
  }

  function changeCustomRate(category: ListingCategory, value: string) {
    setCustomRates((current) => ({ ...current, [category]: value }));
    clearResult();
  }

  function changeTrip(field: TripField, value: string) {
    setTrip((current) => ({ ...current, [field]: value }));
    clearResult();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const numbers = {
      nights: Number(trip.nights),
      people: Number(trip.people),
      mealsPerDay: Number(trip.mealsPerDay),
      trips: Number(trip.trips),
    };

    for (const field of TRIP_FIELDS) {
      const value = numbers[field.id];
      if (!Number.isInteger(value) || value < field.min || value > field.max) {
        setError(
          `${field.label} must be a whole number between ${field.min} and ${field.max}.`,
        );
        return;
      }
    }

    if (!choices.stay && !choices.food && !choices.transport) {
      setError("Choose at least one stay, food or transport option.");
      return;
    }

    const custom = {
      stay: parseCustomRate(customRates.stay),
      food: parseCustomRate(customRates.food),
      transport: parseCustomRate(customRates.transport),
    };
    if (
      [custom.stay, custom.food, custom.transport].some(
        (rate) => rate === null,
      )
    ) {
      setError("Your own rates must be zero or more.");
      return;
    }

    setStatus("loading");
    try {
      const result = await estimateStay({
        hospital,
        ...numbers,
        staySlug: choices.stay || undefined,
        foodSlug: choices.food || undefined,
        transportSlug: choices.transport || undefined,
        customStayPerNight: chosenRate(choices.stay, custom.stay),
        customFoodPerMeal: chosenRate(choices.food, custom.food),
        customTransportPerTrip: chosenRate(
          choices.transport,
          custom.transport,
        ),
      });
      setEstimate(result);
    } catch (caught) {
      const friendly =
        caught instanceof Error &&
        caught.name !== "TypeError" &&
        caught.name !== "TimeoutError"
          ? caught.message
          : "We couldn't reach the estimate service. Check that the API is running and try again.";
      setError(friendly);
    } finally {
      setStatus("idle");
    }
  }

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem]">
      <form onSubmit={handleSubmit} className="space-y-8">
        <section aria-labelledby="hospital-heading">
          <h2 id="hospital-heading" className="text-xl font-bold">
            Hospital
          </h2>
          <label
            htmlFor="planner-hospital"
            className="mt-3 block text-sm font-medium"
          >
            Which hospital are you going to?
          </label>
          <select
            id="planner-hospital"
            value={hospital}
            onChange={(event) =>
              chooseHospital(event.target.value as ListingHospital)
            }
            className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-base focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {HOSPITALS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
                {item.isSample ? " (demo)" : ""}
              </option>
            ))}
          </select>
        </section>

        <section aria-labelledby="trip-heading">
          <h2 id="trip-heading" className="text-xl font-bold">
            Your trip
          </h2>
          <p className="mt-1 text-sm text-ink/70">
            A rough plan is enough. You can change it any time.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TRIP_FIELDS.map((field) => (
              <div key={field.id}>
                <label htmlFor={field.id} className="text-sm font-medium">
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type="number"
                  inputMode="numeric"
                  min={field.min}
                  max={field.max}
                  value={trip[field.id]}
                  onChange={(event) =>
                    changeTrip(field.id, event.target.value)
                  }
                  className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-base focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
                />
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="choices-heading">
          <h2 id="choices-heading" className="text-xl font-bold">
            What you&apos;ll use
          </h2>
          <p className="mt-1 text-sm text-ink/70">
            We start with the lowest listed rate. Pick another place or leave an
            area out.
          </p>
          <div className="mt-4 space-y-4">
            {CATEGORY_ORDER.map((category) => {
              const details = CATEGORY_DETAILS[category];
              const categoryOptions = options[category];
              const selected = choices[category];
              const selectedListing = categoryOptions.find(
                (listing) => listing.slug === selected,
              );
              const rate = selectedListing
                ? listingRate(selectedListing)
                : undefined;

              return (
                <div
                  key={category}
                  className="rounded-2xl border border-line bg-surface p-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${CATEGORY_BADGE_STYLES[category]}`}
                    >
                      {categoryLabel(category)}
                    </span>
                    <p className="text-xs text-ink/70">{details.help}</p>
                  </div>

                  <label
                    htmlFor={`${category}-choice`}
                    className="mt-3 block text-sm font-semibold"
                  >
                    {details.chooseLabel}
                  </label>
                  <select
                    id={`${category}-choice`}
                    value={selected}
                    onChange={(event) =>
                      chooseListing(category, event.target.value)
                    }
                    className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-base focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <option value="">Not included</option>
                    {categoryOptions.map((listing) => {
                      const optionRate = listingRate(listing);
                      return (
                        <option key={listing.slug} value={listing.slug}>
                          {listing.name}
                          {optionRate !== undefined
                            ? ` — ${formatINR(optionRate)} ${details.rateLabel}`
                            : " — rate not listed"}
                          {listing.isSample ? " (demo)" : ""}
                        </option>
                      );
                    })}
                  </select>

                  {selectedListing && (
                    <div className="mt-1.5 space-y-0.5 text-xs leading-relaxed text-ink/70">
                      <p>
                        {rate !== undefined
                          ? `Listed rate: ${formatINR(rate)} ${details.rateLabel}.`
                          : "No rate is listed. Ask the provider, or enter your own below."}
                      </p>
                      {selectedListing.whoFor && (
                        <p>For: {selectedListing.whoFor}.</p>
                      )}
                    </div>
                  )}

                  <label
                    htmlFor={`${category}-custom`}
                    className="mt-3 block text-sm font-medium"
                  >
                    {details.customLabel}{" "}
                    <span className="font-normal text-ink/60">optional</span>
                  </label>
                  <input
                    id={`${category}-custom`}
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={100000}
                    step="1"
                    placeholder="Optional"
                    value={customRates[category]}
                    onChange={(event) =>
                      changeCustomRate(category, event.target.value)
                    }
                    disabled={!selected}
                    className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-base focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:bg-chip/40 disabled:text-ink/50"
                  />
                </div>
              );
            })}
          </div>
        </section>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary hover:bg-primary-strong focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-70"
          >
            {status === "loading" ? "Estimating…" : "Estimate my stay"}
          </button>
          <p className="text-sm text-ink/60">
            Nothing is booked. This is only a cost estimate.
          </p>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-2xl border border-saffron bg-surface p-4 text-sm font-medium leading-relaxed"
          >
            {error}
          </p>
        )}
      </form>

      <aside aria-live="polite" className="lg:sticky lg:top-6 lg:self-start">
        {estimate ? (
          <EstimateCard estimate={estimate} />
        ) : (
          <div className="rounded-3xl border border-dashed border-line bg-surface/60 p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-link">
              Your estimate
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Choose your options and press{" "}
              <span className="font-semibold text-ink">Estimate my stay</span>{" "}
              to see a breakdown for stay, food and transport.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}

function EstimateCard({ estimate }: { estimate: PlannerEstimate }) {
  const hospital = HOSPITALS.find((item) => item.id === estimate.hospital);

  return (
    <div className="rounded-3xl bg-primary p-6 text-on-primary">
      <p className="text-xs font-semibold uppercase tracking-wide text-on-primary/75">
        Estimated total
      </p>
      <p className="mt-1 text-4xl font-semibold tracking-tight">
        {estimate.total !== null
          ? formatINR(estimate.total)
          : "No priced lines"}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-on-primary/80">
        {estimate.nights} {plural(estimate.nights, "night")} ·{" "}
        {estimate.people} {plural(estimate.people, "person", "people")}
        {hospital ? ` · ${hospital.name}` : ""}
      </p>

      <ul className="mt-5 space-y-3 border-t border-white/20 pt-4">
        {estimate.lines.map((line) => (
          <li key={line.category} className="text-sm">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-semibold">
                {categoryLabel(line.category)}
              </span>
              <span className="font-semibold">
                {line.total !== null ? formatINR(line.total) : "Not priced"}
              </span>
            </div>
            <p className="mt-0.5 text-on-primary/80">
              {line.listing.name}
              {line.listing.isSample && (
                <span className="ml-1 text-xs text-on-primary/60">(demo)</span>
              )}
            </p>
            {line.rate !== null && (
              <p className="text-xs text-on-primary/65">
                {formatINR(line.rate)} × {line.quantity}{" "}
                {plural(line.quantity, line.rateUnit)}
              </p>
            )}
          </li>
        ))}
      </ul>

      {estimate.unpricedLineCount > 0 && (
        <p className="mt-4 rounded-xl bg-surface/10 p-3 text-xs leading-relaxed text-on-primary/85">
          {estimate.unpricedLineCount}{" "}
          {plural(estimate.unpricedLineCount, "line")} not included because no
          rate was listed.
        </p>
      )}

      <div className="mt-4 border-t border-white/20 pt-3 text-xs leading-relaxed text-on-primary/70">
        <p>{estimate.notes[0]}</p>
        {estimate.notes.length > 1 && (
          <ul className="mt-2 space-y-1">
            {estimate.notes.slice(1).map((note) => (
              <li key={note}>• {note}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
