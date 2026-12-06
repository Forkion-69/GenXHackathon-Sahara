import { describe, expect, it } from 'vitest';
import { HealthController } from './health.controller.js';

describe('HealthController', () => {
  it('reports ok and a database that is not configured', () => {
    const result = new HealthController().check();
    expect(result.status).toBe('ok');
    expect(result.database).toBe('not configured');
  });
});
