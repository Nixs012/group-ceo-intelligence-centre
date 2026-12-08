import { z } from 'zod';

/**
 * Organization - The parent business group
 */
export const OrganizationSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(255),
  slug: z.string().min(1).max(100),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Organization = z.infer<typeof OrganizationSchema>;

/**
 * Company - A subsidiary company under an organization
 */
export const CompanySchema = z.object({
  id: z.string().uuid(),
  organizationId: z.string().uuid(),
  name: z.string().min(1).max(255),
  slug: z.string().min(1).max(100),
  description: z.string().optional(),
  isActive: z.boolean().default(true),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Company = z.infer<typeof CompanySchema>;

/**
 * API Response wrappers
 */
export const ApiResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.object({
    success: z.boolean(),
    data: dataSchema.optional(),
    error: z
      .object({
        code: z.string(),
        message: z.string(),
        details: z.record(z.unknown()).optional(),
      })
      .optional(),
    timestamp: z.string().datetime(),
  });

export type ApiResponse<T> = z.infer<ReturnType<typeof ApiResponseSchema<z.ZodTypeAny>>> & {
  data?: T;
};

/**
 * Health check response
 */
export const HealthCheckResponseSchema = z.object({
  status: z.enum(['ok', 'degraded', 'down']),
  version: z.string(),
  timestamp: z.string().datetime(),
  checks: z.array(
    z.object({
      name: z.string(),
      status: z.enum(['up', 'down', 'degraded']),
      latencyMs: z.number().optional(),
      message: z.string().optional(),
    })
  ),
});

export type HealthCheckResponse = z.infer<typeof HealthCheckResponseSchema>;