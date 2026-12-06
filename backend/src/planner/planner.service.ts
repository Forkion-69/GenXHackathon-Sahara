import { BadRequestException, Injectable } from '@nestjs/common';
import type {
  ListingCategory,
  ListingHospital,
} from '../listings/listing.schema.js';
import { ListingsService } from '../listings/listings.service.js';
import type {
  PlannerEstimate,
  PlannerEstimateInput,
  PlannerLine,
} from './planner.types.js';

type LineRequest = {
  category: ListingCategory;
  slug?: string;
  customRate?: number;
  rateUnit: PlannerLine['rateUnit'];
  quantity: number;
};

@Injectable()
export class PlannerService {
  constructor(private readonly listingsService: ListingsService) {}

  async estimate(input: PlannerEstimateInput): Promise<PlannerEstimate> {
    const allRequests: LineRequest[] = [
      {
        category: 'stay',
        slug: input.staySlug,
        customRate: input.customStayPerNight,
        rateUnit: 'night',
        quantity: input.nights,
      },
      {
        category: 'food',
        slug: input.foodSlug,
        customRate: input.customFoodPerMeal,
        rateUnit: 'meal',
        quantity: input.people * input.mealsPerDay * input.nights,
      },
      {
        category: 'transport',
        slug: input.transportSlug,
        customRate: input.customTransportPerTrip,
        rateUnit: 'trip',
        quantity: input.trips,
      },
    ];
    const requests = allRequests.filter((request) => Boolean(request.slug));

    const lines = await Promise.all(
      requests.map((request) => this.resolveLine(input.hospital, request)),
    );

    const pricedLines = lines.filter((line) => line.priced);
    const total = pricedLines.length
      ? pricedLines.reduce((sum, line) => sum + (line.total ?? 0), 0)
      : null;

    const anyCustom = requests.some(
      (request) => request.customRate !== undefined,
    );
    const notes = [
      'This is an estimate, not a quote. Confirm current rates with each provider before you travel.',
    ];

    if (lines.some((line) => !line.priced)) {
      notes.push(
        'Some selected options do not list a price. Ask the provider directly; those lines are not included in the total.',
      );
    }
    if (lines.some((line) => line.category === 'stay')) {
      notes.push('Stay is estimated as one room for the family.');
    }
    if (lines.some((line) => line.category === 'food')) {
      notes.push(`Food assumes ${input.mealsPerDay} meals per person per day.`);
    }
    if (lines.some((line) => line.category === 'transport')) {
      notes.push(`Transport covers ${input.trips} trips in total, not per day.`);
    }
    if (anyCustom) {
      notes.push('A custom rate was used for at least one line.');
    }

    return {
      hospital: input.hospital,
      nights: input.nights,
      people: input.people,
      mealsPerDay: input.mealsPerDay,
      trips: input.trips,
      currency: 'INR',
      lines,
      total,
      pricedLineCount: pricedLines.length,
      unpricedLineCount: lines.length - pricedLines.length,
      notes,
    };
  }

  private async resolveLine(
    hospital: ListingHospital,
    request: LineRequest,
  ): Promise<PlannerLine> {
    if (!request.slug) {
      throw new BadRequestException('A listing slug is required.');
    }

    const listing = await this.listingsService.findBySlug(request.slug);

    if (listing.category !== request.category) {
      throw new BadRequestException(
        `${listing.name} is not a ${request.category} listing.`,
      );
    }
    if (!listing.hospitals.includes(hospital)) {
      throw new BadRequestException(
        `${listing.name} is not listed for ${hospital}.`,
      );
    }

    const listingRate =
      request.category === 'stay'
        ? listing.costPerNight
        : request.category === 'food'
          ? listing.costPerMeal
          : listing.costPerTrip;

    const rate = request.customRate ?? listingRate ?? null;
    const total = rate === null ? null : Math.round(rate * request.quantity);

    return {
      category: request.category,
      listing: {
        slug: listing.slug,
        name: listing.name,
        providerType: listing.providerType,
        isSample: listing.isSample,
        cost: listing.cost,
      },
      rate,
      rateUnit: request.rateUnit,
      quantity: request.quantity,
      total,
      priced: rate !== null,
    };
  }
}
