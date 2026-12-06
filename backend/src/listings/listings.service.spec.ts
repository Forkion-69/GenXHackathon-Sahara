import { NotFoundException } from '@nestjs/common';
import type { Connection, Model } from 'mongoose';
import { describe, expect, it, vi } from 'vitest';
import type { Listing } from './listing.schema.js';
import { SEED_LISTINGS } from './listings.seed.js';
import { ListingsService } from './listings.service.js';

describe('ListingsService (seed fallback)', () => {
  const service = new ListingsService();

  it('returns every seed listing when no filter is given', async () => {
    const listings = await service.findAll();
    expect(listings).toHaveLength(19);
  });

  it('orders listings by need, then name', async () => {
    const listings = await service.findAll();

    expect(listings[0].category).toBe('stay');
    expect(listings.at(-1)?.category).toBe('transport');
  });

  it('filters listings by hospital', async () => {
    const listings = await service.findAll({ hospital: 'sassoon' });

    expect(listings.length).toBeGreaterThan(0);
    expect(
      listings.every((listing) => listing.hospitals.includes('sassoon')),
    ).toBe(true);
  });

  it('supports the two demo hospitals', async () => {
    for (const hospital of ['deccan', 'hadapsar'] as const) {
      const listings = await service.findAll({ hospital });

      expect(listings.length).toBeGreaterThanOrEqual(3);
      expect(
        listings.every((listing) => listing.hospitals.includes(hospital)),
      ).toBe(true);
    }
  });

  it('filters listings by category', async () => {
    const listings = await service.findAll({ category: 'food' });

    expect(listings.length).toBeGreaterThan(0);
    expect(
      listings.every((listing) => listing.category === 'food'),
    ).toBe(true);
  });

  it('filters listings by provider type', async () => {
    const listings = await service.findAll({ providerType: 'dharamshala' });

    expect(listings.length).toBeGreaterThan(0);
    expect(
      listings.every((listing) => listing.providerType === 'dharamshala'),
    ).toBe(true);
  });

  it('combines hospital and category filters', async () => {
    const listings = await service.findAll({
      hospital: 'kem',
      category: 'stay',
    });

    expect(listings.length).toBeGreaterThan(0);
    expect(
      listings.every(
        (listing) =>
          listing.hospitals.includes('kem') &&
          listing.category === 'stay',
      ),
    ).toBe(true);
  });

  it('finds a real listing with provider, cost and review data', async () => {
    const listing = await service.findBySlug('kem-aishwarya-canteen');

    expect(listing.name).toBe('Aishwarya Canteen at KEM');
    expect(listing.providerType).toBe('canteen');
    expect(listing.lastCheckedAt).toBe('2026-12-06T00:00:00.000Z');
    expect(listing.reviews).toHaveLength(1);
    expect(listing.reviews[0].isSample).toBe(true);
    expect(listing.reviews[0].date).toBe('2026-11-20T00:00:00.000Z');
  });

  it('returns the sample flag and tracker cost for a sample listing', async () => {
    const listing = await service.findBySlug('sassoon-family-dormitory');

    expect(listing.isSample).toBe(true);
    expect(listing.providerType).toBe('government-hospital');
    expect(listing.costPerNight).toBe(150);
    expect(listing.reviews[0].authorRole).toBe('Hospital social worker');
  });

  it('throws a 404 for an unknown slug', async () => {
    await expect(service.findBySlug('not-a-listing')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('queries MongoDB with all filters when connected', async () => {
    const exec = vi.fn().mockResolvedValue([]);
    const lean = vi.fn().mockReturnValue({ exec });
    const find = vi.fn().mockReturnValue({ lean });
    const model = { find } as unknown as Model<Listing>;
    const connection = { readyState: 1 } as Connection;
    const databaseService = new ListingsService(model, connection);

    await databaseService.findAll({
      hospital: 'kem',
      category: 'stay',
      providerType: 'dharamshala',
    });

    expect(find).toHaveBeenCalledWith({
      hospitals: 'kem',
      category: 'stay',
      providerType: 'dharamshala',
    });
  });

  it('finds a listing by slug in MongoDB when connected', async () => {
    const seed = SEED_LISTINGS[0];
    const exec = vi.fn().mockResolvedValue(seed);
    const lean = vi.fn().mockReturnValue({ exec });
    const findOne = vi.fn().mockReturnValue({ lean });
    const model = { findOne } as unknown as Model<Listing>;
    const connection = { readyState: 1 } as Connection;
    const databaseService = new ListingsService(model, connection);

    const listing = await databaseService.findBySlug(seed.slug);

    expect(findOne).toHaveBeenCalledWith({ slug: seed.slug });
    expect(listing.name).toBe(seed.name);
    expect(listing.source.label).toBe(seed.source.label);
  });
});
