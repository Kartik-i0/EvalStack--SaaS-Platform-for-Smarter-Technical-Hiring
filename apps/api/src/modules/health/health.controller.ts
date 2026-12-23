import type { ApiSuccessResponse, HealthStatus } from '@evalstack/shared';
import type { Request, Response } from 'express';
import { getHealthStatus } from './health.service.js';

export function handleGetHealth(
  _req: Request,
  res: Response<ApiSuccessResponse<HealthStatus>>,
): void {
  const healthStatus = getHealthStatus();
  res.status(200).json({
    success: true,
    data: healthStatus,
  });
}
