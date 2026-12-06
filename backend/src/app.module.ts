import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { HealthController } from './health/health.controller.js';
import { ListingsModule } from './listings/listings.module.js';
import { PlannerModule } from './planner/planner.module.js';

// ConfigModule.forRoot is async in this NestJS version, so wait for .env to load
// before deciding whether the database is configured.
const config = await ConfigModule.forRoot({ isGlobal: true });

const mongoUri = process.env.MONGODB_URI?.trim();
const mongoDbName = process.env.MONGODB_DB_NAME?.trim() || 'sahaara';

const database = mongoUri
  ? [
      MongooseModule.forRoot(mongoUri, {
        dbName: mongoDbName,
        serverSelectionTimeoutMS: 8000,
        retryAttempts: 3,
        retryDelay: 2000,
        verboseRetryLog: true,
        connectionErrorFactory: (error) =>
          new Error(
            `Could not connect to MongoDB. Check MONGODB_URI, the database user and Atlas Network Access. ${error.message}`,
            { cause: error },
          ),
      }),
    ]
  : [];

@Module({
  imports: [
    config,
    ...database,
    ListingsModule.register(Boolean(mongoUri)),
    PlannerModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
