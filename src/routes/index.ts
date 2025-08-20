import { Router } from 'express';
import authRoutes from './auth.routes.js';
import deviceRoutes from './devices.routes.js';

const router = Router();
router.use('/auth', authRoutes);
router.use('/devices', deviceRoutes);

export default router;
