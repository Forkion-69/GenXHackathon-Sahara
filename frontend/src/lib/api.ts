import type {
  Listing,
  ListingHospital,
  PlannerEstimate,
  PlannerEstimateInput,
} from "./types";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:4000";

export async function getListings(
  hospital: ListingHospital,
): Promise<Listing[]> {
  const url = new URL("/listings", API_URL);
  url.searchParams.set("hospital", hospital);

  const response = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`Listings API returned ${response.status}`);
  }

  return (await response.json()) as Listing[];
}

export async function getAllListings(): Promise<Listing[]> {
  const url = new URL("/listings", API_URL);

  const response = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`Listings API returned ${response.status}`);
  }

  return (await response.json()) as Listing[];
}

export async function estimateStay(
  input: PlannerEstimateInput,
): Promise<PlannerEstimate> {
  const response = await fetch(new URL("/planner/estimate", API_URL), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    let message = "We couldn't estimate this stay.";
    try {
      const body = (await response.json()) as {
        message?: string | string[];
      };
      if (body.message) {
        message = Array.isArray(body.message)
          ? body.message.join(" ")
          : body.message;
      }
    } catch {
      // Keep the friendly fallback message.
    }
    throw new Error(message);
  }

  return (await response.json()) as PlannerEstimate;
}

export async function getListing(slug: string): Promise<Listing | null> {
  const url = new URL(`/listings/${encodeURIComponent(slug)}`, API_URL);

  const response = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });

  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Listing API returned ${response.status}`);
  }

  return (await response.json()) as Listing;
}
