import { Request, Response } from 'express';
import { z } from 'zod';
import * as Deals from '../services/deals';

export async function list(req: Request, res: Response) {
  const schema = z.object({
    cityId: z.string().optional(),
    categoryId: z.string().optional(),
    q: z.string().optional(),
    limit: z.coerce.number().min(1).max(100).optional(),
    offset: z.coerce.number().min(0).optional(),
  });
  const params = schema.parse(req.query);
  const items = await Deals.listDeals(params);
  res.json({ success: true, data: items });
}

export async function create(req: Request, res: Response) {
  const schema = z.object({
    title: z.string().min(2),
    description: z.string().min(5),
    price: z.number().int().positive(),
    discountPct: z.number().int().min(0).max(95).optional(),
    merchantId: z.string(),
    cityId: z.string().optional(),
    categoryId: z.string().optional(),
    imageUrl: z.string().url().optional(),
  });
  const data = schema.parse(req.body);
  const deal = await Deals.createDeal(data);
  res.status(201).json({ success: true, data: deal });
}
