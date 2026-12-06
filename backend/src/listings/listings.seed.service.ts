import { Injectable, Logger, type OnApplicationBootstrap } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';
import { Listing } from './listing.schema.js';
import { SEED_LISTINGS } from './listings.seed.js';

@Injectable()
export class ListingsSeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(ListingsSeedService.name);

  constructor(
    @InjectModel(Listing.name) private readonly listingModel: Model<Listing>,
  ) {}

  async onApplicationBootstrap() {
    const count = await this.listingModel.estimatedDocumentCount();
    if (count > 0) {
      this.logger.log(
        `Listings collection already has ${count} documents; skipping seed.`,
      );
      return;
    }

    await this.listingModel.insertMany(SEED_LISTINGS);
    this.logger.log(`Seeded ${SEED_LISTINGS.length} listings.`);
  }
}
