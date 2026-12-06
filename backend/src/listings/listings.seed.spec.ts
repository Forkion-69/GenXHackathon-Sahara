import { describe, expect, it } from 'vitest';
import { LISTING_CATEGORIES } from './listing.schema.js';
import { SEED_LISTINGS } from './listings.seed.js';

describe('SEED_LISTINGS', () => {
  it('has unique slugs', () => {
    const slugs = SEED_LISTINGS.map((listing) => listing.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('uses only the supported categories', () => {
    for (const listing of SEED_LISTINGS) {
      expect(LISTING_CATEGORIES).toContain(listing.category);
    }
  });

  it('gives every listing a source and a last-checked date', () => {
    for (const listing of SEED_LISTINGS) {
      expect(listing.source.label.trim()).not.toBe('');
      expect(listing.lastCheckedAt).toBeInstanceOf(Date);
      expect(Number.isNaN(listing.lastCheckedAt.getTime())).toBe(false);
    }
  });

  it('marks sample listings clearly and leaves real listings unmarked', () => {
    for (const listing of SEED_LISTINGS) {
      if (listing.isSample) {
        expect(listing.source.label).toBe('Sample listing for the Sahaara demo');
      } else {
        expect(listing.source.label).not.toBe(
          'Sample listing for the Sahaara demo',
        );
      }
    }
  });

  it('keeps every review within the 1 to 5 rating range', () => {
    for (const listing of SEED_LISTINGS) {
      for (const review of listing.reviews) {
        expect(review.authorRole.trim()).not.toBe('');
        expect(review.text.trim()).not.toBe('');
        expect(review.rating).toBeGreaterThanOrEqual(1);
        expect(review.rating).toBeLessThanOrEqual(5);
        expect(review.isSample).toBe(true);
      }
    }
  });

  it('keeps every listed cost at zero or above', () => {
    for (const listing of SEED_LISTINGS) {
      for (const cost of [
        listing.costPerNight,
        listing.costPerMeal,
        listing.costPerTrip,
      ]) {
        if (cost !== undefined) {
          expect(cost).toBeGreaterThanOrEqual(0);
        }
      }
    }
  });
});
