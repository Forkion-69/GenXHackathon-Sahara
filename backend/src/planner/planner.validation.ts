import { BadRequestException } from '@nestjs/common';
import {
  LISTING_HOSPITALS,
  type ListingHospital,
} from '../listings/listing.schema.js';
import type { PlannerEstimateInput } from './planner.types.js';

type Body = Record<string, unknown>;

function asObject(value: unknown): Body {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new BadRequestException('Request body must be a JSON object.');
  }
  return value as Body;
}

function readHospital(body: Body): ListingHospital {
  const value = body.hospital;
  if (
    typeof value !== 'string' ||
    !(LISTING_HOSPITALS as readonly string[]).includes(value)
  ) {
    throw new BadRequestException(
      `hospital must be one of: ${LISTING_HOSPITALS.join(', ')}`,
    );
  }
  return value as ListingHospital;
}

function readInteger(
  body: Body,
  field: string,
  min: number,
  max: number,
  fallback?: number,
): number {
  const value = body[field];
  if ((value === undefined || value === null) && fallback !== undefined) {
    return fallback;
  }
  if (
    typeof value !== 'number' ||
    !Number.isInteger(value) ||
    value < min ||
    value > max
  ) {
    throw new BadRequestException(
      `${field} must be an integer between ${min} and ${max}.`,
    );
  }
  return value;
}

function readOptionalString(body: Body, field: string): string | undefined {
  const value = body[field];
  if (value === undefined || value === null) return undefined;
  if (typeof value !== 'string') {
    throw new BadRequestException(`${field} must be a string.`);
  }
  const trimmed = value.trim();
  if (!trimmed) {
    throw new BadRequestException(`${field} must not be empty.`);
  }
  if (trimmed.length > 120) {
    throw new BadRequestException(`${field} is too long.`);
  }
  return trimmed;
}

function readOptionalRate(body: Body, field: string): number | undefined {
  const value = body[field];
  if (value === undefined || value === null) return undefined;
  if (
    typeof value !== 'number' ||
    !Number.isFinite(value) ||
    value < 0 ||
    value > 100000
  ) {
    throw new BadRequestException(
      `${field} must be a number between 0 and 100000.`,
    );
  }
  return value;
}

export function parsePlannerInput(value: unknown): PlannerEstimateInput {
  const body = asObject(value);

  const hospital = readHospital(body);
  const nights = readInteger(body, 'nights', 1, 60);
  const people = readInteger(body, 'people', 1, 20);
  const mealsPerDay = readInteger(body, 'mealsPerDay', 1, 6, 3);
  const trips = readInteger(body, 'trips', 0, 20, 2);

  const staySlug = readOptionalString(body, 'staySlug');
  const foodSlug = readOptionalString(body, 'foodSlug');
  const transportSlug = readOptionalString(body, 'transportSlug');

  const customStayPerNight = readOptionalRate(body, 'customStayPerNight');
  const customFoodPerMeal = readOptionalRate(body, 'customFoodPerMeal');
  const customTransportPerTrip = readOptionalRate(
    body,
    'customTransportPerTrip',
  );

  if (!staySlug && !foodSlug && !transportSlug) {
    throw new BadRequestException(
      'Choose at least one listing: staySlug, foodSlug or transportSlug.',
    );
  }
  if (customStayPerNight !== undefined && !staySlug) {
    throw new BadRequestException(
      'customStayPerNight requires staySlug.',
    );
  }
  if (customFoodPerMeal !== undefined && !foodSlug) {
    throw new BadRequestException('customFoodPerMeal requires foodSlug.');
  }
  if (customTransportPerTrip !== undefined && !transportSlug) {
    throw new BadRequestException(
      'customTransportPerTrip requires transportSlug.',
    );
  }

  return {
    hospital,
    nights,
    people,
    mealsPerDay,
    trips,
    staySlug,
    foodSlug,
    transportSlug,
    customStayPerNight,
    customFoodPerMeal,
    customTransportPerTrip,
  };
}
