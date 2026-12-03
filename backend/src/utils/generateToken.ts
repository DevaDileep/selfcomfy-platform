import jwt, { type SignOptions } from 'jsonwebtoken';

export const generateToken = (id: string, role: string): string => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error('JWT_SECRET must be configured before issuing tokens.');
  }

  const expiresIn = (process.env.JWT_EXPIRES_IN || '1d') as SignOptions['expiresIn'];

  return jwt.sign({ id, role }, secret, { expiresIn });
};
