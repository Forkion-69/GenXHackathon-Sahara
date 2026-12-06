import { Controller, Get, Optional } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import type { Connection } from 'mongoose';

const STATES: Record<number, string> = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

@Controller()
export class HealthController {
  constructor(
    @Optional() @InjectConnection() private readonly connection?: Connection,
  ) {}

  @Get()
  root() {
    return this.check();
  }

  @Get('health')
  check() {
    const database = this.connection
      ? (STATES[this.connection.readyState] ?? 'unknown')
      : 'not configured';

    return {
      status:
        this.connection && this.connection.readyState !== 1 ? 'degraded' : 'ok',
      service: 'sahaara-api',
      database,
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    };
  }
}
