import type { HealthStatus } from '@evalstack/shared';
import { env } from '../../config/env.js';

const SERVICE_NAME = 'evalstack-api';

export function getHealthStatus(): HealthStatus {
  return {
    status: 'ok',
    service: SERVICE_NAME,
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.round(process.uptime()),
  };
}
