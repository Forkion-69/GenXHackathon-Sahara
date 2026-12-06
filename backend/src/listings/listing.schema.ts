import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import type { HydratedDocument } from 'mongoose';

export const LISTING_CATEGORIES = ['stay', 'food', 'transport'] as const;
export type ListingCategory = (typeof LISTING_CATEGORIES)[number];

export const LISTING_HOSPITALS = ['sassoon', 'kem'] as const;
export type ListingHospital = (typeof LISTING_HOSPITALS)[number];

export const LISTING_PROVIDER_TYPES = [
  'dharamshala',
  'government-hospital',
  'private-hospital',
  'trust',
  'hostel',
  'lodge',
  'hotel',
  'canteen',
  'annadan',
  'ambulance',
  'shuttle',
  'other',
] as const;
export type ListingProviderType = (typeof LISTING_PROVIDER_TYPES)[number];

@Schema({ _id: false })
export class ListingSource {
  @Prop({ required: true })
  label!: string;

  @Prop()
  url?: string;
}
export const ListingSourceSchema = SchemaFactory.createForClass(ListingSource);

@Schema({ _id: false })
export class ListingReview {
  @Prop({ required: true })
  authorRole!: string;

  @Prop({ required: true, min: 1, max: 5 })
  rating!: number;

  @Prop({ required: true })
  text!: string;

  @Prop({ type: Date, required: true })
  date!: Date;

  @Prop()
  source?: string;

  @Prop({ default: true })
  isSample!: boolean;
}
export const ListingReviewSchema = SchemaFactory.createForClass(ListingReview);

@Schema({ timestamps: true, versionKey: false })
export class Listing {
  @Prop({ required: true, unique: true, index: true })
  slug!: string;

  @Prop({ required: true })
  name!: string;

  @Prop({
    type: String,
    required: true,
    enum: LISTING_CATEGORIES,
    index: true,
  })
  category!: ListingCategory;

  @Prop({
    type: String,
    required: true,
    enum: LISTING_PROVIDER_TYPES,
    index: true,
  })
  providerType!: ListingProviderType;

  @Prop({
    type: [String],
    required: true,
    enum: LISTING_HOSPITALS,
    index: true,
  })
  hospitals!: ListingHospital[];

  @Prop({ required: true })
  summary!: string;

  @Prop({ required: true })
  description!: string;

  @Prop()
  address?: string;

  @Prop()
  area?: string;

  @Prop()
  phone?: string;

  @Prop()
  contactNote?: string;

  @Prop()
  email?: string;

  @Prop()
  website?: string;

  @Prop()
  whoFor?: string;

  @Prop()
  timings?: string;

  @Prop()
  cost?: string;

  @Prop({ min: 0 })
  costPerNight?: number;

  @Prop({ min: 0 })
  costPerMeal?: number;

  @Prop({ min: 0 })
  costPerTrip?: number;

  @Prop(ListingSourceSchema)
  source!: ListingSource;

  @Prop({ type: Date, required: true })
  lastCheckedAt!: Date;

  @Prop({ type: [ListingReviewSchema], default: [] })
  reviews!: ListingReview[];

  @Prop({ default: false })
  isSample!: boolean;
}

export type ListingDocument = HydratedDocument<Listing>;
export const ListingSchema = SchemaFactory.createForClass(Listing);
