import {
  BadRequestException,
  Controller,
  Get,
  Param,
  Query,
} from '@nestjs/common';
import {
  LISTING_CATEGORIES,
  LISTING_HOSPITALS,
  LISTING_PROVIDER_TYPES,
  type ListingCategory,
  type ListingHospital,
  type ListingProviderType,
} from './listing.schema.js';
import { ListingsService } from './listings.service.js';

@Controller('listings')
export class ListingsController {
  constructor(private readonly listingsService: ListingsService) {}

  @Get()
  findAll(
    @Query('hospital') hospital?: string,
    @Query('category') category?: string,
    @Query('provider') provider?: string,
  ) {
    return this.listingsService.findAll({
      hospital: this.parseHospital(hospital),
      category: this.parseCategory(category),
      providerType: this.parseProviderType(provider),
    });
  }

  @Get(':slug')
  findBySlug(@Param('slug') slug: string) {
    return this.listingsService.findBySlug(slug);
  }

  private parseHospital(value?: string): ListingHospital | undefined {
    if (!value) return undefined;
    if ((LISTING_HOSPITALS as readonly string[]).includes(value)) {
      return value as ListingHospital;
    }
    throw new BadRequestException(
      `hospital must be one of: ${LISTING_HOSPITALS.join(', ')}`,
    );
  }

  private parseCategory(value?: string): ListingCategory | undefined {
    if (!value) return undefined;
    if ((LISTING_CATEGORIES as readonly string[]).includes(value)) {
      return value as ListingCategory;
    }
    throw new BadRequestException(
      `category must be one of: ${LISTING_CATEGORIES.join(', ')}`,
    );
  }

  private parseProviderType(value?: string): ListingProviderType | undefined {
    if (!value) return undefined;
    if ((LISTING_PROVIDER_TYPES as readonly string[]).includes(value)) {
      return value as ListingProviderType;
    }
    throw new BadRequestException(
      `provider must be one of: ${LISTING_PROVIDER_TYPES.join(', ')}`,
    );
  }
}
