import { prisma } from '../db/prisma';

export async function listDeals(opts: { cityId?: string; categoryId?: string; q?: string; limit?: number; offset?: number }) {
  const { cityId, categoryId, q, limit = 20, offset = 0 } = opts;
  return prisma.deal.findMany({
    where: {
      active: true,
      cityId: cityId || undefined,
      categoryId: categoryId || undefined,
      OR: q ? [
        { title: { contains: q, mode: 'insensitive' } },
        { description: { contains: q, mode: 'insensitive' } },
      ] : undefined,
    },
    include: { merchant: true, city: true, category: true },
    take: limit,
    skip: offset,
    orderBy: { createdAt: 'desc' },
  });
}

export async function createDeal(data: {
  title: string; description: string; price: number; discountPct?: number;
  merchantId: string; cityId?: string; categoryId?: string; imageUrl?: string;
}) {
  return prisma.deal.create({ data });
}
