import { BadRequestException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { ListingsController } from './listings.controller.js';
import { ListingsService } from './listings.service.js';

describe('ListingsController', () => {
  const controller = new ListingsController(new ListingsService());

  it('passes hospital and category filters to the service', async () => {
    const listings = await controller.findAll('sassoon', 'food');

    expect(listings.length).toBeGreaterThan(0);
    expect(
      listings.every(
        (listing) =>
          listing.hospitals.includes('sassoon') &&
          listing.category === 'food',
      ),
    ).toBe(true);
  });

  it('rejects an unknown hospital', () => {
    expect(() => controller.findAll('unknown')).toThrow(BadRequestException);
  });

  it('rejects an unknown category', () => {
    expect(() => controller.findAll(undefined, 'unknown')).toThrow(
      BadRequestException,
    );
  });

  it('passes the provider filter to the service', async () => {
    const listings = await controller.findAll(
      undefined,
      undefined,
      'dharamshala',
    );

    expect(listings.length).toBeGreaterThan(0);
    expect(
      listings.every((listing) => listing.providerType === 'dharamshala'),
    ).toBe(true);
  });

  it('rejects an unknown provider', () => {
    expect(() => controller.findAll(undefined, undefined, 'unknown')).toThrow(
      BadRequestException,
    );
  });
});
