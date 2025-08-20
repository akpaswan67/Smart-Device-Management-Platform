import rateLimit, { ipKeyGenerator } from 'express-rate-limit';
import { config } from '../config.js';
import type { Request } from 'express';

export const perUserLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: config.rateLimitPerMin,
  keyGenerator: (req: Request) => {
    // Use user id if authenticated; fallback to IP
    const auth = (req as any).user?.id;
    return auth || ipKeyGenerator(req.ip || '');
  },
  standardHeaders: true,
  legacyHeaders: false
});

export const ipLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: config.rateLimitPerMin,
  keyGenerator: (req: Request) => ipKeyGenerator(req.ip || ''),
  standardHeaders: true,
  legacyHeaders: false
});
