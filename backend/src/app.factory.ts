import type { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

const DEFAULT_FRONTEND_ORIGINS = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'https://gen-x-hackathon-sahara.vercel.app',
];

export async function createApp(): Promise<INestApplication> {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  const configured = (config.get<string>('FRONTEND_URL') ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  const origins = Array.from(
    new Set([...DEFAULT_FRONTEND_ORIGINS, ...configured]),
  );

  app.enableCors({ origin: origins });
  app.enableShutdownHooks();

  return app;
}
