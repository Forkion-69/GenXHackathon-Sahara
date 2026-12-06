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

export type PlannerEstimateInput = {
  hospital: ListingHospital;
  nights: number;
  people: number;
  mealsPerDay: number;
  trips: number;
  staySlug?: string;
  foodSlug?: string;
  transportSlug?: string;
  customStayPerNight?: number;
  customFoodPerMeal?: number;
  customTransportPerTrip?: number;
};

export type PlannerLine = {
  category: ListingCategory;
  listing: {
    slug: string;
    name: string;
    providerType: ListingProviderType;
    isSample: boolean;
    cost?: string;
  };
  rate: number | null;
  rateUnit: "night" | "meal" | "trip";
  quantity: number;
  total: number | null;
  priced: boolean;
};

export type PlannerEstimate = {
  hospital: ListingHospital;
  nights: number;
  people: number;
  mealsPerDay: number;
  trips: number;
  currency: "INR";
  lines: PlannerLine[];
  total: number | null;
  pricedLineCount: number;
  unpricedLineCount: number;
  notes: string[];
};
