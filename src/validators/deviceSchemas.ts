import { z } from 'zod';

export const createDeviceSchema = z.object({
  body: z.object({
    name: z.string().min(1),
    type: z.string().min(1),
    status: z.enum(['active','inactive']).optional().default('inactive')
  })
});

export const updateDeviceSchema = z.object({
  body: z.object({
    name: z.string().min(1).optional(),
    type: z.string().min(1).optional(),
    status: z.enum(['active','inactive']).optional()
  })
});

export const heartbeatSchema = z.object({
  body: z.object({
    status: z.enum(['active','inactive']).optional()
  })
});
