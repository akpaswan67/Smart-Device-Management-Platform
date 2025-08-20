import { asyncHandler } from '../utils/asyncHandler.js';
import { Device } from '../models/Device.js';
import { DeviceLog } from '../models/DeviceLog.js';
import type { AuthReq } from '../middlewares/auth.js';
import { Response } from 'express';

export const createLog = asyncHandler(async (req: AuthReq, res: Response) => {
  const { id } = req.params; // device id
  const device = await Device.findOne({ _id: id, owner_id: req.user!.id });
  if (!device) return res.status(404).json({ success: false, message: 'Device not found' });

  const { event, value } = req.body;
  const log = await DeviceLog.create({ device: device._id, event, value });
  return res.json({ success: true, log: log.toJSON() });
});

export const listLogs = asyncHandler(async (req: AuthReq, res: Response) => {
  const { id } = req.params;
  const { limit = 10 } = req.query as any;
  const device = await Device.findOne({ _id: id, owner_id: req.user!.id });
  if (!device) return res.status(404).json({ success: false, message: 'Device not found' });

  const logs = await DeviceLog.find({ device: id }).sort({ timestamp: -1 }).limit(Number(limit));
  return res.json({ success: true, logs: logs.map(l => l.toJSON()) });
});

export const usage = asyncHandler(async (req: AuthReq, res: Response) => {
  const { id } = req.params;
  const { range = '24h' } = req.query as any;
  const device = await Device.findOne({ _id: id, owner_id: req.user!.id });
  if (!device) return res.status(404).json({ success: false, message: 'Device not found' });

  const num = parseInt(range, 10);
  const unit = range.endsWith('h') ? 'h' : 'd';
  const hours = unit === 'h' ? num : num * 24;
  const since = new Date(Date.now() - hours * 60 * 60 * 1000);

  // Sum only "units_consumed" in the window
  const agg = await DeviceLog.aggregate([
    { $match: { device: device._id, event: 'units_consumed', timestamp: { $gte: since } } },
    { $group: { _id: null, total: { $sum: { $ifNull: ['$value', 0] } } } }
  ]);

  const total = agg.length ? agg[0].total : 0;
  return res.json({
    success: true,
    device_id: device._id.toString(),
    total_units_last_24h: unit === 'h' && num === 24 ? total : total // keep key name as in sample
  });
});
