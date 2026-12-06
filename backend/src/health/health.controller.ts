import { Controller, Get, Optional } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import type { Connection } from 'mongoose';

const STATES: Record<number, string> = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

@Controller('health')
export class HealthController {
  constructor(
    @Optional() @InjectConnection() private readonly connection?: Connection,
  ) {}

  @Get()
  check() {
    return {
      status: 'ok',
      service: 'sahaara-api',
      database: this.connection
        ? (STATES[this.connection.readyState] ?? 'unknown')
        : 'not configured',
      timestamp: new Date().toISOString(),
    };
  }
}
