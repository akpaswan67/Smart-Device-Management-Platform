import bcrypt from 'bcryptjs';
import { asyncHandler } from '../utils/asyncHandler.js';
import { User } from '../models/User.js';
import { signToken } from '../utils/auth.js';
import { Request, Response } from 'express';

export const signup = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, password, role } = req.body;
  const lowerCaseEmail = email.toLowerCase();
  const exists = await User.findOne({ email: lowerCaseEmail });
  if (exists) return res.status(409).json({ success: false, message: 'Email already in use' });
  const hash = await bcrypt.hash(password, 10);
  try {
    await User.create({ name, email: lowerCaseEmail, password: hash, role: role || 'user' });
  } catch (error: any) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: 'Email already in use' });
    }
    throw error; // Re-throw other errors
  }
  return res.json({ success: true, message: 'User registered successfully' });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user: { _id: string, name: string, email: string, role: string, password: string } | null = await User.findOne({ email });
  if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ success: false, message: 'Invalid credentials' });

  const token = signToken({ id: user._id.toString(), name: user.name, email: user.email, role: user.role as 'user' | 'admin' });
  return res.json({
    success: true,
    token,
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
});
