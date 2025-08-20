import cron from 'node-cron';
import { Device } from '../models/Device.js';

export const scheduleDeactivation = () => {
  // Run every hour
  cron.schedule('0 * * * *', async () => {
    const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);
    await Device.updateMany(
      {
        $or: [
          { last_active_at: { $lt: cutoff } },
          { last_active_at: null }
        ],
        status: { $ne: 'inactive' }
      },
      { $set: { status: 'inactive' } }
    );
    // console.log('Deactivation job ran');
  });
};
