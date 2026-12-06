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
  type ListingCategory,
  type ListingHospital,
} from './listing.schema.js';
import { ListingsService } from './listings.service.js';

@Controller('listings')
export class ListingsController {
  constructor(private readonly listingsService: ListingsService) {}

  @Get()
  findAll(
    @Query('hospital') hospital?: string,
    @Query('category') category?: string,
  ) {
    return this.listingsService.findAll({
      hospital: this.parseHospital(hospital),
      category: this.parseCategory(category),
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
}
