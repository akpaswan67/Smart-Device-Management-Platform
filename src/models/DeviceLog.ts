import mongoose from 'mongoose';

const deviceLogSchema = new mongoose.Schema({
  device: { type: mongoose.Schema.Types.ObjectId, ref: 'Device', required: true, index: true },
  event: { type: String, required: true },
  value: { type: Number, default: null },
}, { timestamps: { createdAt: 'timestamp', updatedAt: false } });

deviceLogSchema.set('toJSON', {
  transform: (_doc, ret: any) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

export const DeviceLog = mongoose.model('DeviceLog', deviceLogSchema);
