"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { CATEGORIES } from "@/lib/categories";
import type { Listing, ListingCategory } from "@/lib/types";
import ListingCard from "./ListingCard";

type Filter = "all" | ListingCategory;

export default function HospitalBrowser({ listings }: { listings: Listing[] }) {
  const searchParams = useSearchParams();
  const requestedNeed = searchParams.get("need");
  const initialFilter: Filter =
    requestedNeed === "stay" ||
    requestedNeed === "food" ||
    requestedNeed === "transport"
      ? requestedNeed
      : "all";
  const [filter, setFilter] = useState<Filter>(initialFilter);

  if (listings.length === 0) {
    return (
      <div className="rounded-2xl border border-line bg-surface p-6">
        <h2 className="text-xl font-bold">No listings yet</h2>
        <p className="mt-2 text-ink/80">
          We haven&apos;t added any support listings for this hospital yet.
          Please check back soon.
        </p>
      </div>
    );
  }

  const visible =
    filter === "all"
      ? listings
      : listings.filter((listing) => listing.category === filter);

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All", count: listings.length },
    ...CATEGORIES.map((category) => ({
      id: category.id,
      label: category.label,
      count: listings.filter((listing) => listing.category === category.id)
        .length,
    })),
  ];

  return (
    <section aria-labelledby="listings-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="listings-heading" className="text-2xl font-bold tracking-tight">
          What&apos;s nearby
        </h2>
        <p className="text-sm text-ink/70">
          {visible.length} {visible.length === 1 ? "listing" : "listings"}
        </p>
      </div>

      <div
        className="mt-4 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by type of help"
      >
        {filters.map((item) => {
          const active = filter === item.id;
          const disabled = item.id !== "all" && item.count === 0;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              aria-pressed={active}
              disabled={disabled}
              className={`min-h-11 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                active
                  ? "bg-primary text-on-primary"
                  : disabled
                    ? "cursor-not-allowed bg-surface text-ink/50 ring-1 ring-line"
                    : "bg-surface text-ink ring-1 ring-line hover:bg-chip/60"
              }`}
            >
              {item.label}
              <span
                className={
                  active ? "ml-1.5 text-on-primary" : "ml-1.5 text-ink/70"
                }
              >
                {item.count}
              </span>
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-line bg-surface p-6">
          <h3 className="text-lg font-bold">Nothing listed here yet</h3>
          <p className="mt-2 text-ink/80">
            Try another category, or check back soon.
          </p>
        </div>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {visible.map((listing) => (
            <li key={listing.slug}>
              <ListingCard listing={listing} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
