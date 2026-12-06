import type { Connection } from 'mongoose';
import { describe, expect, it } from 'vitest';
import { HealthController } from './health.controller.js';

describe('HealthController', () => {
  it('reports ok when no database is configured', () => {
    const health = new HealthController().check();

    expect(health.status).toBe('ok');
    expect(health.database).toBe('not configured');
  });

  it('reports a connected database', () => {
    const health = new HealthController({
      readyState: 1,
    } as Connection).check();

    expect(health.status).toBe('ok');
    expect(health.database).toBe('connected');
  });

  it('reports degraded when the database is configured but disconnected', () => {
    const health = new HealthController({
      readyState: 0,
    } as Connection).check();

    expect(health.status).toBe('degraded');
    expect(health.database).toBe('disconnected');
  });
});
