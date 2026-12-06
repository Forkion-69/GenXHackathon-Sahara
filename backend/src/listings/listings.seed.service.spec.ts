import type { Connection, Model } from 'mongoose';
import { describe, expect, it, vi } from 'vitest';
import type { Listing } from './listing.schema.js';
import { SEED_LISTINGS } from './listings.seed.js';
import { ListingsSeedService } from './listings.seed.service.js';

type SeedOperation = {
  updateOne: {
    filter: { slug: string };
    update: { $set: Record<string, unknown> };
    upsert: boolean;
  };
};

function createService(readyState = 1) {
  const bulkWrite = vi.fn().mockResolvedValue({
    upsertedCount: SEED_LISTINGS.length,
    modifiedCount: 0,
  });
  const exec = vi.fn().mockResolvedValue({ deletedCount: 0 });
  const deleteMany = vi.fn().mockReturnValue({ exec });
  const model = { bulkWrite, deleteMany } as unknown as Model<Listing>;
  const connection = { readyState } as Connection;

  return {
    service: new ListingsSeedService(model, connection),
    bulkWrite,
    deleteMany,
    exec,
  };
}

describe('ListingsSeedService', () => {
  it('upserts every seed listing and marks it as seed data', async () => {
    const { service, bulkWrite } = createService();

    await service.onApplicationBootstrap();

    expect(bulkWrite).toHaveBeenCalledOnce();
    const operations = bulkWrite.mock.calls[0][0] as SeedOperation[];
    expect(operations).toHaveLength(SEED_LISTINGS.length);
    expect(operations[0].updateOne.filter).toEqual({
      slug: SEED_LISTINGS[0].slug,
    });
    expect(operations[0].updateOne.update.$set.isSeed).toBe(true);
    expect(operations[0].updateOne.upsert).toBe(true);
  });

  it('removes retired seed listings and stale seed documents', async () => {
    const { service, deleteMany } = createService();

    await service.onApplicationBootstrap();

    expect(deleteMany).toHaveBeenCalledOnce();
    const filter = deleteMany.mock.calls[0][0] as {
      $or: unknown[];
    };
    expect(filter.$or).toHaveLength(2);
    expect(filter.$or[0]).toEqual({
      slug: {
        $in: [
          'sassoon-mjpjay-desk',
          'sassoon-social-services',
          'kem-medical-social-work',
          'kem-tpa-counter',
        ],
      },
    });
    expect(filter.$or[1]).toEqual({
      isSeed: true,
      slug: { $nin: SEED_LISTINGS.map((listing) => listing.slug) },
    });
  });

  it('skips the sync when the database is not connected', async () => {
    const { service, bulkWrite, deleteMany } = createService(0);

    await service.onApplicationBootstrap();

    expect(bulkWrite).not.toHaveBeenCalled();
    expect(deleteMany).not.toHaveBeenCalled();
  });
});
