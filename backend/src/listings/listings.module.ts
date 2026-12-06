import { Module, type DynamicModule } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Listing, ListingSchema } from './listing.schema.js';
import { ListingsController } from './listings.controller.js';
import { ListingsSeedService } from './listings.seed.service.js';
import { ListingsService } from './listings.service.js';

@Module({})
export class ListingsModule {
  /**
   * The model is registered only when a database is configured. Without one,
   * ListingsService falls back to the seed data, so the site still works.
   */
  static register(databaseEnabled: boolean): DynamicModule {
    const imports = databaseEnabled
      ? [
          MongooseModule.forFeature([
            { name: Listing.name, schema: ListingSchema },
          ]),
        ]
      : [];

    return {
      module: ListingsModule,
      global: true,
      imports,
      controllers: [ListingsController],
      providers: [
        ListingsService,
        ...(databaseEnabled ? [ListingsSeedService] : []),
      ],
      exports: [ListingsService],
    };
  }
}
