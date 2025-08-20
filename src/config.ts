import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '4000', 10),
  mongoUri: process.env.MONGO_URI ,
  jwtSecret: process.env.JWT_SECRET ,
  rateLimitPerMin: parseInt(process.env.RATE_LIMIT_PER_MIN || '100', 10),
};
