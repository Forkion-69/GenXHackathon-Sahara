import mongoose from 'mongoose';
import { describe, expect, it } from 'vitest';
import { ListingSchema } from './listing.schema.js';
import { SEED_LISTINGS } from './listings.seed.js';

const ListingTestModel =
  mongoose.models.ListingSchemaTest ??
  mongoose.model('ListingSchemaTest', ListingSchema);

function listingDoc(overrides: Record<string, unknown> = {}) {
  return new ListingTestModel({ ...SEED_LISTINGS[0], ...overrides });
}

describe('ListingSchema', () => {
  it('accepts a valid seed listing', async () => {
    await expect(listingDoc().validate()).resolves.toBeUndefined();
  });

  it('defaults the internal seed flag to false', () => {
    expect(listingDoc().isSeed).toBe(false);
  });

  it('requires at least one hospital', async () => {
    await expect(
      listingDoc({ hospitals: [] }).validate(),
    ).rejects.toThrow(/At least one hospital/);
  });

  it('rejects an unknown category', async () => {
    await expect(
      listingDoc({ category: 'financial' }).validate(),
    ).rejects.toThrow();
  });

  it('rejects a negative cost', async () => {
    await expect(
      listingDoc({ costPerNight: -1 }).validate(),
    ).rejects.toThrow();
  });

  it('rejects a review rating outside 1 to 5', async () => {
    const review = { ...SEED_LISTINGS[0].reviews[0], rating: 6 };

    await expect(
      listingDoc({ reviews: [review] }).validate(),
    ).rejects.toThrow();
  });
});
