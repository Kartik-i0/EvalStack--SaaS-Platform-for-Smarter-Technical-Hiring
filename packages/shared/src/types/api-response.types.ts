import { z } from 'zod';

export interface ApiSuccessResponse<TData> {
  success: true;
  data: TData;
}

export interface ApiErrorDetail {
  code: string;
  message: string;
  details?: unknown;
}

export interface ApiErrorResponse {
  success: false;
  error: ApiErrorDetail;
}

export type ApiResponse<TData> = ApiSuccessResponse<TData> | ApiErrorResponse;

export const healthStatusSchema = z.object({
  status: z.literal('ok'),
  service: z.string(),
  environment: z.string(),
  timestamp: z.string(),
  uptimeSeconds: z.number(),
});

export type HealthStatus = z.infer<typeof healthStatusSchema>;
