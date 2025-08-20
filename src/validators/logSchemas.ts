import { z } from 'zod';

export const createLogSchema = z.object({
  body: z.object({
    event: z.string().min(1),
    value: z.number().optional()
  })
});

export const fetchLogsSchema = z.object({
  query: z.object({
    limit: z.coerce.number().int().positive().max(100).optional().default(10)
  })
});

export const usageQuerySchema = z.object({
  query: z.object({
    range: z.string().regex(/^\d+(h|d)$/).default('24h') // e.g., 24h, 7d
  })
});
