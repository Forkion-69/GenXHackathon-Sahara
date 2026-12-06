import { NotFoundException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { ListingsService } from './listings.service.js';

describe('ListingsService (seed fallback)', () => {
  const service = new ListingsService();

  it('returns every seed listing when no filter is given', async () => {
    const listings = await service.findAll();
    expect(listings).toHaveLength(13);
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

  it('filters listings by category', async () => {
    const listings = await service.findAll({ category: 'food' });

    expect(listings.length).toBeGreaterThan(0);
    expect(
      listings.every((listing) => listing.category === 'food'),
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
});
