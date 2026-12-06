import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import StayPlanner from "@/components/StayPlanner";
import { getAllListings } from "@/lib/api";
import { getHospital } from "@/lib/hospitals";
import type { Listing, ListingHospital } from "@/lib/types";

export const metadata: Metadata = {
  title: "Plan your stay | Sahaara",
  description:
    "Estimate the cost of stay, food and transport near your hospital.",
};

type PageProps = {
  searchParams: Promise<{ hospital?: string | string[] }>;
};

export default function PlanPage({ searchParams }: PageProps) {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-10 sm:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm font-medium text-link hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span aria-hidden="true">←</span> All hospitals
      </Link>

      <Suspense fallback={<PlannerSkeleton />}>
        <PlannerContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function PlannerContent({ searchParams }: PageProps) {
  const params = await searchParams;
  const requested = Array.isArray(params.hospital)
    ? params.hospital[0]
    : params.hospital;
  const initialHospital =
    requested && getHospital(requested)
      ? (requested as ListingHospital)
      : undefined;

  let listings: Listing[] | null = null;
  try {
    listings = await getAllListings();
  } catch {
    listings = null;
  }

  return (
    <div className="mt-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-link">
          Expense estimate
        </p>
        <h1 className="mt-1 text-4xl font-semibold tracking-tight sm:text-5xl">
          Plan your stay
        </h1>
        <p className="mt-3 max-w-prose text-lg leading-relaxed text-ink/80">
          Choose the places you expect to use near the hospital, and we&apos;ll
          add up stay, food and transport from the listed rates.
        </p>
      </header>

      {listings ? (
        <StayPlanner listings={listings} initialHospital={initialHospital} />
      ) : (
        <PlannerError />
      )}
    </div>
  );
}

function PlannerError() {
  return (
    <div className="mt-8 rounded-2xl border border-saffron bg-surface p-6">
      <h2 className="text-xl font-bold">We couldn&apos;t load the planner</h2>
      <p className="mt-2 leading-relaxed text-ink/80">
        The listings service may be offline. Please try again in a moment.
      </p>
      <Link
        href="/plan"
        className="mt-4 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary hover:bg-primary-strong focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Try again
      </Link>
    </div>
  );
}

function PlannerSkeleton() {
  return (
    <div role="status" className="mt-6">
      <span className="sr-only">Loading the stay planner…</span>
      <div className="animate-pulse" aria-hidden="true">
        <div className="h-4 w-28 rounded bg-chip" />
        <div className="mt-3 h-10 w-2/3 rounded bg-chip" />
        <div className="mt-3 h-4 w-1/2 rounded bg-chip" />
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem]">
          <div className="space-y-4">
            <div className="h-28 rounded-2xl bg-chip" />
            <div className="h-28 rounded-2xl bg-chip" />
            <div className="h-52 rounded-2xl bg-chip" />
          </div>
          <div className="h-64 rounded-3xl bg-chip" />
        </div>
      </div>
    </div>
  );
}
