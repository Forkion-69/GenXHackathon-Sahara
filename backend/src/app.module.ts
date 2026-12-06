import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { HealthController } from './health/health.controller.js';
import { ListingsModule } from './listings/listings.module.js';

// Loads .env into process.env before MONGODB_URI is read below.
const config = ConfigModule.forRoot({ isGlobal: true });

// The database connects only when MONGODB_URI is set, so the API can still start without it.
const mongoUri = process.env.MONGODB_URI;
const database = mongoUri ? [MongooseModule.forRoot(mongoUri)] : [];

@Module({
  imports: [
    config,
    ...database,
    ListingsModule.register(Boolean(mongoUri)),
  ],
  controllers: [HealthController],
})
export class AppModule {}
