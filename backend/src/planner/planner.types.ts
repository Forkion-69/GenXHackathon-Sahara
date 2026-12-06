import type {
  ListingCategory,
  ListingHospital,
  ListingProviderType,
} from '../listings/listing.schema.js';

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
  rateUnit: 'night' | 'meal' | 'trip';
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
  currency: 'INR';
  lines: PlannerLine[];
  total: number | null;
  pricedLineCount: number;
  unpricedLineCount: number;
  notes: string[];
};
