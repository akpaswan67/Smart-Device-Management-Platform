import mongoose from 'mongoose';
import { config } from './config.js';

export const connectDB = async () => {
  if (!config.mongoUri) {
    throw new Error('MongoDB connection URI is not defined in config.');
  }
  await mongoose.connect(config.mongoUri);
  console.log('Mongo connected');
};
