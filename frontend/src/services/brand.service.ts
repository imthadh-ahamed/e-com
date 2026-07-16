import { mockLatency } from "@/lib/sleep";
import { mockBrands, findBrandBySlug } from "@/mock";
import type { Brand } from "@/types";

export async function getBrands(): Promise<Brand[]> {
  await mockLatency();
  return mockBrands;
}

export async function getFeaturedBrands(limit = 8): Promise<Brand[]> {
  await mockLatency();
  return mockBrands.filter((b) => b.isFeatured).slice(0, limit);
}

export async function getBrandBySlug(slug: string): Promise<Brand | null> {
  await mockLatency();
  return findBrandBySlug(slug) ?? null;
}
