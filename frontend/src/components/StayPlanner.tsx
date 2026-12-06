"use client";

import { useMemo, useState, type FormEvent } from "react";
import { estimateStay } from "@/lib/api";
import {
  CATEGORY_BADGE_STYLES,
  categoryLabel,
} from "@/lib/categories";
import { formatINR } from "@/lib/money";
import { HOSPITALS } from "@/lib/hospitals";
import {
  CATEGORY_DETAILS,
  CATEGORY_ORDER,
  TRIP_FIELDS,
  defaultChoices,
  listingRate,
  validatePlannerForm,
  type TripField,
} from "@/lib/planner";
import type {
  Listing,
  ListingCategory,
  ListingHospital,
  PlannerEstimate,
} from "@/lib/types";
import EstimateCard from "./EstimateCard";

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
    clearResult();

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

    const validation = validatePlannerForm({
      hospital,
      trip,
      choices,
      customRates,
    });
    if (!validation.ok) {
      setError(validation.error);
      return;
    }

    setStatus("loading");
    try {
      const result = await estimateStay(validation.payload);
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
      <form onSubmit={handleSubmit} noValidate className="space-y-8">
        <section aria-labelledby="hospital-heading">
          <h2 id="hospital-heading" className="text-xl font-bold text-ink">
            Hospital
          </h2>
          <label
            htmlFor="planner-hospital"
            className="mt-3 block text-sm font-medium text-ink"
          >
            Which hospital are you going to?
          </label>
          <select
            id="planner-hospital"
            value={hospital}
            onChange={(event) =>
              chooseHospital(event.target.value as ListingHospital)
            }
            className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-base text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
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
          <h2 id="trip-heading" className="text-xl font-bold text-ink">
            Your trip
          </h2>
          <p className="mt-1 text-sm text-muted">
            A rough plan is enough. You can change it any time.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TRIP_FIELDS.map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={field.id}
                  className="block text-sm font-medium text-ink"
                >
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
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-base text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
                />
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="choices-heading">
          <h2 id="choices-heading" className="text-xl font-bold text-ink">
            What you&apos;ll use
          </h2>
          <p className="mt-1 text-sm text-muted">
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
                  className="rounded-2xl border border-line bg-surface p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${CATEGORY_BADGE_STYLES[category]}`}
                    >
                      {categoryLabel(category)}
                    </span>
                    <p className="text-xs text-muted">{details.help}</p>
                  </div>

                  <label
                    htmlFor={`${category}-choice`}
                    className="mt-3 block text-sm font-semibold text-ink"
                  >
                    {details.chooseLabel}
                  </label>
                  <select
                    id={`${category}-choice`}
                    value={selected}
                    onChange={(event) =>
                      chooseListing(category, event.target.value)
                    }
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-base text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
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
                    <div className="mt-2 space-y-0.5 text-xs leading-relaxed text-muted">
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
                    className="mt-3 block text-sm font-medium text-ink"
                  >
                    {details.customLabel}{" "}
                    <span className="font-normal text-muted">(optional)</span>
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
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-base text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:bg-chip/40 disabled:text-muted"
                  />
                </div>
              );
            })}
          </div>
        </section>

        {error && (
          <p
            role="alert"
            className="rounded-2xl border border-saffron bg-surface p-4 text-sm font-medium leading-relaxed text-ink"
          >
            {error}
          </p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <button
            type="submit"
            disabled={status === "loading"}
            aria-busy={status === "loading"}
            className="btn-primary w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto"
          >
            {status === "loading" ? "Estimating…" : "Estimate my stay"}
          </button>
          <p className="text-sm text-muted">
            Nothing is booked. This is only a cost estimate.
          </p>
        </div>
      </form>

      <aside aria-live="polite" className="lg:sticky lg:top-24 lg:self-start">
        {estimate ? (
          <EstimateCard estimate={estimate} />
        ) : (
          <div className="rounded-3xl border border-dashed border-line bg-surface/60 p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-link">
              Your estimate
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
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
