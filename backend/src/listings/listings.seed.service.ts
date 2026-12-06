import {
  Injectable,
  Logger,
  Optional,
  type OnApplicationBootstrap,
} from '@nestjs/common';
import { InjectConnection, InjectModel } from '@nestjs/mongoose';
import type { Connection, Model } from 'mongoose';
import { Listing } from './listing.schema.js';
import { SEED_LISTINGS } from './listings.seed.js';

// Slugs that used to be seeded but are no longer part of the product.
// They are removed on startup so an older Atlas database is cleaned up too.
const RETIRED_SEED_SLUGS = [
  'sassoon-mjpjay-desk',
  'sassoon-social-services',
  'kem-medical-social-work',
  'kem-tpa-counter',
];

@Injectable()
export class ListingsSeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(ListingsSeedService.name);

  constructor(
    @InjectModel(Listing.name) private readonly listingModel: Model<Listing>,
    @Optional()
    @InjectConnection()
    private readonly connection?: Connection,
  ) {}

  async onApplicationBootstrap() {
    if (this.connection && this.connection.readyState !== 1) {
      this.logger.warn(
        'Database is not connected; skipping seed sync and using the in-memory seed data.',
      );
      return;
    }

    try {
      await this.sync();
    } catch (error) {
      this.logger.error(
        'Could not sync seed listings to MongoDB. Check the database user permissions and connection.',
        error instanceof Error ? error.stack : undefined,
      );
      throw error;
    }
  }

  private async sync() {
    const seedSlugs = SEED_LISTINGS.map((listing) => listing.slug);

    const result = await this.listingModel.bulkWrite(
      SEED_LISTINGS.map((listing) => ({
        updateOne: {
          filter: { slug: listing.slug },
          update: { $set: { ...listing, isSeed: true } },
          upsert: true,
        },
      })),
      { ordered: false },
    );

    const retired = await this.listingModel
      .deleteMany({
        $or: [
          { slug: { $in: RETIRED_SEED_SLUGS } },
          { isSeed: true, slug: { $nin: seedSlugs } },
        ],
      })
      .exec();

    this.logger.log(
      `Seed sync complete: ${result.upsertedCount} added, ${result.modifiedCount} updated, ${retired.deletedCount} retired.`,
    );
  }
}
