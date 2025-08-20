import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/auth.js';

export type AuthReq = Request & { user?: { id: string; role: 'user'|'admin'; email: string; name: string } };

export const requireAuth = (req: AuthReq, res: Response, next: NextFunction) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ success: false, message: 'Missing token' });

  try {
    const payload = verifyToken(token);
    req.user = { id: payload.id, role: payload.role, email: payload.email, name: payload.name };
    next();
  } catch {
    return res.status(401).json({ success: false, message: 'Invalid token' });
  }
};
