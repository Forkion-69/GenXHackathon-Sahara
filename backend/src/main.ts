import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  const frontendUrls = (
    config.get<string>('FRONTEND_URL') ??
    'http://localhost:3000,http://127.0.0.1:3000'
  )
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.enableCors({ origin: frontendUrls });
  app.enableShutdownHooks();

  const port = config.get<string>('PORT') ?? '4000';
  await app.listen(port);

  const logger = new Logger('Bootstrap');
  logger.log(`Sahaara API listening on http://localhost:${port}`);
  if (config.get<string>('MONGODB_URI')?.trim()) {
    logger.log(
      `MongoDB Atlas configured (database: ${config.get<string>('MONGODB_DB_NAME')?.trim() || 'sahaara'}).`,
    );
  } else {
    logger.log(
      'MongoDB not configured; serving the seed data from memory. Set MONGODB_URI to use Atlas.',
    );
  }
}

await bootstrap();
