import { BadRequestException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { ListingsService } from '../listings/listings.service.js';
import { PlannerController } from './planner.controller.js';
import { PlannerService } from './planner.service.js';

const controller = new PlannerController(new PlannerService(new ListingsService()));

describe('PlannerController', () => {
  it('parses a valid estimate request', async () => {
    const estimate = await controller.estimate({
      hospital: 'sassoon',
      nights: 3,
      people: 2,
      mealsPerDay: 3,
      trips: 2,
      staySlug: 'sassoon-family-dormitory',
      foodSlug: 'sassoon-subsidised-canteen',
      transportSlug: 'pune-station-hospital-shuttle',
    });

    expect(estimate.total).toBe(1090);
  });

  it('defaults meals per day and trips when they are omitted', async () => {
    const estimate = await controller.estimate({
      hospital: 'sassoon',
      nights: 1,
      people: 1,
      staySlug: 'sassoon-family-dormitory',
      foodSlug: 'sassoon-subsidised-canteen',
    });

    expect(estimate.mealsPerDay).toBe(3);
    expect(estimate.trips).toBe(2);
  });

  it('rejects a non-object body', () => {
    expect(() => controller.estimate(null)).toThrow(BadRequestException);
  });

  it('rejects a missing nights value', () => {
    expect(() =>
      controller.estimate({
        hospital: 'sassoon',
        people: 1,
        staySlug: 'sassoon-family-dormitory',
      }),
    ).toThrow(BadRequestException);
  });

  it('rejects an unknown hospital', () => {
    expect(() =>
      controller.estimate({
        hospital: 'unknown',
        nights: 1,
        people: 1,
        staySlug: 'sassoon-family-dormitory',
      }),
    ).toThrow(BadRequestException);
  });

  it('rejects a request with no selected options', () => {
    expect(() =>
      controller.estimate({
        hospital: 'sassoon',
        nights: 1,
        people: 1,
      }),
    ).toThrow(BadRequestException);
  });

  it('rejects a custom rate without its listing', () => {
    expect(() =>
      controller.estimate({
        hospital: 'sassoon',
        nights: 1,
        people: 1,
        customStayPerNight: 100,
      }),
    ).toThrow(BadRequestException);
  });

  it('rejects an out-of-range meal count', () => {
    expect(() =>
      controller.estimate({
        hospital: 'sassoon',
        nights: 1,
        people: 1,
        mealsPerDay: 0,
        staySlug: 'sassoon-family-dormitory',
      }),
    ).toThrow(BadRequestException);
  });
});
