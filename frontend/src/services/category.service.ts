import { mockLatency } from "@/lib/sleep";
import { mockCategories, findCategoryBySlug } from "@/mock";
import type { Category } from "@/types";

export async function getCategories(): Promise<Category[]> {
  await mockLatency();
  return mockCategories;
}

export async function getFeaturedCategories(limit = 6): Promise<Category[]> {
  await mockLatency();
  return mockCategories.filter((c) => c.isFeatured).slice(0, limit);
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  await mockLatency();
  return findCategoryBySlug(slug) ?? null;
}
