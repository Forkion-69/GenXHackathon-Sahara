"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { CATEGORIES } from "@/lib/categories";
import type { Listing, ListingCategory } from "@/lib/types";
import ListingCard from "./ListingCard";

type Filter = "all" | ListingCategory;

function parseNeedParam(value: string | null): Filter {
  return value === "stay" || value === "food" || value === "transport"
    ? value
    : "all";
}

export default function HospitalBrowser({ listings }: { listings: Listing[] }) {
  const searchParams = useSearchParams();
  const [filter, setFilter] = useState<Filter>(() =>
    parseNeedParam(searchParams.get("need")),
  );

  const visible = useMemo(
    () =>
      filter === "all"
        ? listings
        : listings.filter((listing) => listing.category === filter),
    [filter, listings],
  );

  const filters = useMemo<{ id: Filter; label: string; count: number }[]>(
    () => [
      { id: "all", label: "All", count: listings.length },
      ...CATEGORIES.map((category) => ({
        id: category.id,
        label: category.label,
        count: listings.filter((listing) => listing.category === category.id)
          .length,
      })),
    ],
    [listings],
  );

  function selectFilter(next: Filter) {
    setFilter(next);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (next === "all") {
        url.searchParams.delete("need");
      } else {
        url.searchParams.set("need", next);
      }
      window.history.replaceState(null, "", url);
    }
  }

  if (listings.length === 0) {
    return (
      <div className="rounded-2xl border border-line bg-surface p-6">
        <h2 className="text-xl font-bold text-ink">No listings yet</h2>
        <p className="mt-2 text-muted">
          We haven&apos;t added any support listings for this hospital yet.
          Please check back soon.
        </p>
      </div>
    );
  }

  return (
    <section aria-labelledby="listings-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="listings-heading" className="text-2xl font-bold tracking-tight">
          What&apos;s nearby
        </h2>
        <p className="text-sm font-medium text-muted">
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
              onClick={() => selectFilter(item.id)}
              aria-pressed={active}
              disabled={disabled}
              className={`inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                active
                  ? "bg-primary text-on-primary"
                  : disabled
                    ? "cursor-not-allowed bg-surface text-muted/60 ring-1 ring-line"
                    : "bg-surface text-ink ring-1 ring-line hover:bg-chip/60"
              }`}
            >
              <span>{item.label}</span>
              <span
                className={
                  active ? "ml-1.5 text-on-primary" : "ml-1.5 text-muted"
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
          <h3 className="text-lg font-bold text-ink">Nothing listed here yet</h3>
          <p className="mt-2 text-muted">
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
