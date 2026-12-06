export type ListingCategory = "stay" | "food" | "transport";

export type ListingHospital = "sassoon" | "kem" | "deccan" | "hadapsar";

export type ListingProviderType =
  | "dharamshala"
  | "government-hospital"
  | "private-hospital"
  | "trust"
  | "hostel"
  | "lodge"
  | "hotel"
  | "canteen"
  | "annadan"
  | "ambulance"
  | "shuttle"
  | "other";

export type ListingReview = {
  authorRole: string;
  rating: number;
  text: string;
  date: string;
  source?: string;
  isSample: boolean;
};

export type Listing = {
  slug: string;
  name: string;
  category: ListingCategory;
  providerType: ListingProviderType;
  hospitals: ListingHospital[];
  summary: string;
  description: string;
  address?: string;
  area?: string;
  phone?: string;
  contactNote?: string;
  email?: string;
  website?: string;
  whoFor?: string;
  timings?: string;
  cost?: string;
  costPerNight?: number;
  costPerMeal?: number;
  costPerTrip?: number;
  source: { label: string; url?: string };
  lastCheckedAt: string;
  reviews: ListingReview[];
  isSample: boolean;
};
