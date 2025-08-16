import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config';

export interface AuthPayload { sub: string; role: string; }

declare global {
  namespace Express {
    interface Request {
      user?: AuthPayload;
    }
  }
}

export function auth(required = true) {
  return (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers.authorization;
    if (!header) return required ? res.status(401).json({ message: 'Missing auth header' }) : next();
    const token = header.replace('Bearer ', '');
    try {
      const decoded = jwt.verify(token, config.jwt.accessSecret) as AuthPayload;
      req.user = decoded;
      next();
    } catch (e) {
      return res.status(401).json({ message: 'Invalid token' });
    }
  };
}
