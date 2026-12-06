import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createApp } from './app.factory.js';

async function bootstrap() {
  const app = await createApp();
  const config = app.get(ConfigService);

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
