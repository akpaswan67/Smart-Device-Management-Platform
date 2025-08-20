import { Router } from 'express';
import { signup, login } from '../controllers/auth.controller.js';
import { validate } from '../middlewares/validate.js';
import { signupSchema, loginSchema } from '../validators/authSchemas.js';
import { ipLimiter } from '../middlewares/limiter.js';

const router = Router();
router.post('/signup', ipLimiter, validate(signupSchema), signup);
router.post('/login', ipLimiter, validate(loginSchema), login);

export default router;
