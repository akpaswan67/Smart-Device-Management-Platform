import jwt from 'jsonwebtoken';
import { config } from '../config.js';

export type JwtPayload = { id: string; name: string; email: string; role: 'user'|'admin' };

export const signToken = (payload: JwtPayload) =>
  jwt.sign(payload, config.jwtSecret, { expiresIn: '7d' });

export const verifyToken = (token: string) =>
  jwt.verify(token, config.jwtSecret) as JwtPayload;
