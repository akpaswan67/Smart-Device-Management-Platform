import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.js';
import { perUserLimiter } from '../middlewares/limiter.js';
import { validate } from '../middlewares/validate.js';
import { createDeviceSchema, updateDeviceSchema, heartbeatSchema } from '../validators/deviceSchemas.js';
import { createDevice, listDevices, updateDevice, deleteDevice, heartbeat } from '../controllers/devices.controller.js';
import { createLog, listLogs, usage } from '../controllers/logs.controller.js';
import { fetchLogsSchema, createLogSchema, usageQuerySchema } from '../validators/logSchemas.js';

const router = Router();

router.use(requireAuth, perUserLimiter);

// Devices CRUD
router.post('/', validate(createDeviceSchema), createDevice);
router.get('/', listDevices);
router.patch('/:id', validate(updateDeviceSchema), updateDevice);
router.delete('/:id', deleteDevice);

// Heartbeat
router.post('/:id/heartbeat', validate(heartbeatSchema), heartbeat);

// Logs & Analytics
router.post('/:id/logs', validate(createLogSchema), createLog);
router.get('/:id/logs', validate(fetchLogsSchema), listLogs);
router.get('/:id/usage', validate(usageQuerySchema), usage);

export default router;
