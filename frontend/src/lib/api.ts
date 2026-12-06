import type { Listing, ListingHospital } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export async function getListings(
  hospital: ListingHospital,
): Promise<Listing[]> {
  const url = new URL("/listings", API_URL);
  url.searchParams.set("hospital", hospital);

  const response = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) {
    throw new Error(`Listings API returned ${response.status}`);
  }

  return (await response.json()) as Listing[];
}

export async function getListing(slug: string): Promise<Listing | null> {
  const url = new URL(`/listings/${encodeURIComponent(slug)}`, API_URL);

  const response = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });

  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Listing API returned ${response.status}`);
  }

  return (await response.json()) as Listing;
}
