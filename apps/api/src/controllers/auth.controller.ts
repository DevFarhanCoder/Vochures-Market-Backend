import { Request, Response } from 'express';
import { z } from 'zod';
import * as Auth from '../services/auth';

const credsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().optional(),
});

export async function register(req: Request, res: Response) {
  const { email, password, name } = credsSchema.parse(req.body);
  const tokens = await Auth.register(email, password, name);
  res.json(tokens);
}

export async function login(req: Request, res: Response) {
  const { email, password } = credsSchema.parse(req.body);
  const tokens = await Auth.login(email, password);
  res.json(tokens);
}
