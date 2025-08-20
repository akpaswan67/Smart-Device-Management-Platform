import { asyncHandler } from '../utils/asyncHandler.js';
import { Device } from '../models/Device.js';
import type { AuthReq } from '../middlewares/auth.js';
import { Response } from 'express';

export const createDevice = asyncHandler(async (req: AuthReq, res: Response) => {
  const { name, type, status } = req.body;
  const device = await Device.create({
    name, type, status: status || 'inactive', owner_id: req.user!.id, last_active_at: null
  });
  return res.json({ success: true, device: device.toJSON() });
});

export const listDevices = asyncHandler(async (req: AuthReq, res: Response) => {
  const { type, status } = req.query as any;
  const filter: any = { owner_id: req.user!.id };
  if (type) filter.type = type;
  if (status) filter.status = status;
  const devices = await Device.find(filter).sort({ createdAt: -1 });
  return res.json({ success: true, devices: devices.map(d => d.toJSON()) });
});

export const updateDevice = asyncHandler(async (req: AuthReq, res: Response) => {
  const { id } = req.params;
  const update: any = {};
  ['name','type','status','last_active_at'].forEach(k => {
    if (req.body[k] !== undefined) update[k] = req.body[k];
  });

  const device = await Device.findOneAndUpdate(
    { _id: id, owner_id: req.user!.id }, update, { new: true }
  );
  if (!device) return res.status(404).json({ success: false, message: 'Device not found' });
  return res.json({ success: true, device: device.toJSON() });
});

export const deleteDevice = asyncHandler(async (req: AuthReq, res: Response) => {
  const { id } = req.params;
  const device = await Device.findOneAndDelete({ _id: id, owner_id: req.user!.id });
  if (!device) return res.status(404).json({ success: false, message: 'Device not found' });
  return res.json({ success: true, message: 'Device removed' });
});

export const heartbeat = asyncHandler(async (req: AuthReq, res: Response) => {
  const { id } = req.params;
  const now = new Date();
  const toSet: any = { last_active_at: now };
  if (req.body.status) toSet.status = req.body.status;

  const device = await Device.findOneAndUpdate(
    { _id: id, owner_id: req.user!.id }, { $set: toSet }, { new: true }
  );
  if (!device) return res.status(404).json({ success: false, message: 'Device not found' });

  return res.json({ success: true, message: 'Device heartbeat recorded', last_active_at: device.last_active_at });
});
