import {
  Injectable,
  NotFoundException,
  Optional,
} from '@nestjs/common';
import { InjectConnection, InjectModel } from '@nestjs/mongoose';
import type { Connection, Model, QueryFilter } from 'mongoose';
import {
  Listing,
  type ListingCategory,
  type ListingHospital,
  type ListingProviderType,
} from './listing.schema.js';
import { SEED_LISTINGS } from './listings.seed.js';

export type ListingFilters = {
  hospital?: ListingHospital;
  category?: ListingCategory;
  providerType?: ListingProviderType;
};

export type ListingReviewDto = {
  authorRole: string;
  rating: number;
  text: string;
  date: string;
  source?: string;
  isSample: boolean;
};

export type ListingDto = {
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
  reviews: ListingReviewDto[];
  isSample: boolean;
};

type ReviewLike = Omit<ListingReviewDto, 'date'> & {
  date: Date | string;
};

type ListingLike = Omit<ListingDto, 'lastCheckedAt' | 'reviews'> & {
  lastCheckedAt: Date | string;
  reviews?: ReviewLike[];
};

function toIsoDate(value: Date | string): string {
  return value instanceof Date
    ? value.toISOString()
    : new Date(value).toISOString();
}

function toDto(listing: ListingLike): ListingDto {
  return {
    slug: listing.slug,
    name: listing.name,
    category: listing.category,
    providerType: listing.providerType,
    hospitals: [...listing.hospitals],
    summary: listing.summary,
    description: listing.description,
    address: listing.address,
    area: listing.area,
    phone: listing.phone,
    contactNote: listing.contactNote,
    email: listing.email,
    website: listing.website,
    whoFor: listing.whoFor,
    timings: listing.timings,
    cost: listing.cost,
    costPerNight: listing.costPerNight,
    costPerMeal: listing.costPerMeal,
    costPerTrip: listing.costPerTrip,
    source: {
      label: listing.source?.label ?? 'Source not recorded',
      url: listing.source?.url,
    },
    lastCheckedAt: toIsoDate(listing.lastCheckedAt),
    reviews: (listing.reviews ?? []).map((review) => ({
      authorRole: review.authorRole,
      rating: review.rating,
      text: review.text,
      date: toIsoDate(review.date),
      source: review.source,
      isSample: review.isSample,
    })),
    isSample: listing.isSample,
  };
}

const CATEGORY_ORDER: Record<ListingCategory, number> = {
  stay: 0,
  food: 1,
  transport: 2,
};

function byCategoryThenName(a: ListingDto, b: ListingDto): number {
  return (
    CATEGORY_ORDER[a.category] - CATEGORY_ORDER[b.category] ||
    a.name.localeCompare(b.name)
  );
}

@Injectable()
export class ListingsService {
  constructor(
    @Optional()
    @InjectModel(Listing.name)
    private readonly listingModel?: Model<Listing>,
    @Optional()
    @InjectConnection()
    private readonly connection?: Connection,
  ) {}

  private get databaseReady(): boolean {
    return Boolean(this.listingModel && this.connection?.readyState === 1);
  }

  async findAll(filters: ListingFilters = {}): Promise<ListingDto[]> {
    if (this.databaseReady && this.listingModel) {
      const query: QueryFilter<Listing> = {};
      if (filters.hospital) query.hospitals = filters.hospital;
      if (filters.category) query.category = filters.category;
      if (filters.providerType) query.providerType = filters.providerType;

      const listings = await this.listingModel.find(query).lean().exec();

      return listings
        .map((listing) => toDto(listing as ListingLike))
        .sort(byCategoryThenName);
    }

    return SEED_LISTINGS.filter(
      (listing) =>
        (!filters.hospital || listing.hospitals.includes(filters.hospital)) &&
        (!filters.category || listing.category === filters.category) &&
        (!filters.providerType ||
          listing.providerType === filters.providerType),
    )
      .map(toDto)
      .sort(byCategoryThenName);
  }

  async findBySlug(slug: string): Promise<ListingDto> {
    if (this.databaseReady && this.listingModel) {
      const listing = await this.listingModel
        .findOne({ slug })
        .lean()
        .exec();

      if (!listing) {
        throw new NotFoundException(`No listing found for "${slug}".`);
      }

      return toDto(listing as ListingLike);
    }

    const listing = SEED_LISTINGS.find((item) => item.slug === slug);
    if (!listing) {
      throw new NotFoundException(`No listing found for "${slug}".`);
    }

    return toDto(listing);
  }
}
