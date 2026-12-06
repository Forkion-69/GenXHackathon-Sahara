import { BadRequestException, NotFoundException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { ListingsService } from '../listings/listings.service.js';
import { PlannerService } from './planner.service.js';

const service = new PlannerService(new ListingsService());

describe('PlannerService', () => {
  it('estimates a full stay from the selected listing rates', async () => {
    const estimate = await service.estimate({
      hospital: 'sassoon',
      nights: 3,
      people: 2,
      mealsPerDay: 3,
      trips: 2,
      staySlug: 'sassoon-family-dormitory',
      foodSlug: 'sassoon-subsidised-canteen',
      transportSlug: 'pune-station-hospital-shuttle',
    });

    expect(estimate.lines).toHaveLength(3);
    expect(estimate.lines[0]).toMatchObject({
      category: 'stay',
      rate: 150,
      quantity: 3,
      total: 450,
      priced: true,
    });
    expect(estimate.lines[1]).toMatchObject({
      category: 'food',
      rate: 30,
      quantity: 18,
      total: 540,
      priced: true,
    });
    expect(estimate.lines[2]).toMatchObject({
      category: 'transport',
      rate: 50,
      quantity: 2,
      total: 100,
      priced: true,
    });
    expect(estimate.total).toBe(1090);
    expect(estimate.currency).toBe('INR');
    expect(estimate.pricedLineCount).toBe(3);
    expect(estimate.unpricedLineCount).toBe(0);
  });

  it('handles free listings as a real zero cost', async () => {
    const estimate = await service.estimate({
      hospital: 'kem',
      nights: 2,
      people: 1,
      mealsPerDay: 3,
      trips: 1,
      staySlug: 'kem-dharamshala',
      foodSlug: 'kem-annadan',
      transportSlug: 'mems-108-ambulance',
    });

    expect(estimate.total).toBe(0);
    expect(estimate.pricedLineCount).toBe(3);
    expect(estimate.unpricedLineCount).toBe(0);
  });

  it('estimates a stay for a demo hospital', async () => {
    const estimate = await service.estimate({
      hospital: 'deccan',
      nights: 2,
      people: 1,
      mealsPerDay: 3,
      trips: 1,
      staySlug: 'deccan-family-dharamshala',
      foodSlug: 'deccan-annadan',
      transportSlug: 'deccan-hospital-shuttle',
    });

    expect(estimate.total).toBe(40);
    expect(estimate.pricedLineCount).toBe(3);
  });

  it('multiplies food by people, meals and nights', async () => {
    const estimate = await service.estimate({
      hospital: 'sassoon',
      nights: 2,
      people: 3,
      mealsPerDay: 2,
      trips: 0,
      foodSlug: 'sassoon-subsidised-canteen',
    });

    expect(estimate.lines[0]).toMatchObject({
      category: 'food',
      rate: 30,
      quantity: 12,
      total: 360,
    });
    expect(estimate.total).toBe(360);
  });

  it('leaves unpriced listings out of the total and says so', async () => {
    const estimate = await service.estimate({
      hospital: 'sassoon',
      nights: 2,
      people: 1,
      mealsPerDay: 3,
      trips: 2,
      staySlug: 'sassoon-hospital-dharamshala',
    });

    expect(estimate.lines[0]).toMatchObject({
      category: 'stay',
      rate: null,
      total: null,
      priced: false,
    });
    expect(estimate.total).toBeNull();
    expect(estimate.unpricedLineCount).toBe(1);
    expect(estimate.notes.join(' ')).toMatch(/do not list a price/i);
  });

  it('uses a custom rate when the listing has no price', async () => {
    const estimate = await service.estimate({
      hospital: 'sassoon',
      nights: 2,
      people: 1,
      mealsPerDay: 3,
      trips: 2,
      staySlug: 'sassoon-hospital-dharamshala',
      customStayPerNight: 100,
    });

    expect(estimate.lines[0]).toMatchObject({
      rate: 100,
      quantity: 2,
      total: 200,
      priced: true,
    });
    expect(estimate.total).toBe(200);
    expect(estimate.notes.join(' ')).toMatch(/custom rate/i);
  });

  it('rejects a listing from another hospital', async () => {
    await expect(
      service.estimate({
        hospital: 'sassoon',
        nights: 1,
        people: 1,
        mealsPerDay: 3,
        trips: 0,
        staySlug: 'hotel-karishma-kem',
      }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('rejects a listing from the wrong category', async () => {
    await expect(
      service.estimate({
        hospital: 'kem',
        nights: 1,
        people: 1,
        mealsPerDay: 3,
        trips: 0,
        staySlug: 'kem-annadan',
      }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('throws a 404 for an unknown listing', async () => {
    await expect(
      service.estimate({
        hospital: 'kem',
        nights: 1,
        people: 1,
        mealsPerDay: 3,
        trips: 0,
        staySlug: 'missing-listing',
      }),
    ).rejects.toBeInstanceOf(NotFoundException);
  });
});
