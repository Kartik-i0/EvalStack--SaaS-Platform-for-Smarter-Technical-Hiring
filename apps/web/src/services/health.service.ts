import {
  healthStatusSchema,
  type ApiResponse,
  type HealthStatus,
} from '@evalstack/shared';
import { webEnv } from '../config/env';

export async function fetchApiHealth(signal?: AbortSignal): Promise<HealthStatus> {
  const response = await fetch(`${webEnv.apiBaseUrl}/health`, { signal });

  if (!response.ok) {
    throw new Error(`API health check failed with status ${response.status}`);
  }

  const body = (await response.json()) as ApiResponse<unknown>;
  if (!body.success) {
    throw new Error(body.error.message);
  }

  return healthStatusSchema.parse(body.data);
}
