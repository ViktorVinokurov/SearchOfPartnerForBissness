import { Proposal } from '@/entities/proposals';

export const resolveCategoryId = (offer: Proposal) => {
  const unsafeOffer = offer as unknown as {
    category?: { id?: unknown };
    categoryId?: unknown;
  };

  const rawCategoryId = unsafeOffer.category?.id ?? unsafeOffer.categoryId;

  if (typeof rawCategoryId === 'number') {
    return rawCategoryId;
  }

  if (typeof rawCategoryId === 'string' && rawCategoryId.trim()) {
    const parsed = Number(rawCategoryId);
    return Number.isFinite(parsed) ? parsed : null;
  }

  return null;
};
