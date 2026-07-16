import { mockLatency } from "@/lib/sleep";
import { mockProducts, mockCategories, mockBrands } from "@/mock";
import type { Product, SearchSuggestion } from "@/types";

export const TRENDING_SEARCHES = [
  "wireless headphones",
  "running shoes",
  "office chair",
  "smart watch",
  "coffee maker",
  "yoga mat",
];

export async function searchProducts(query: string): Promise<Product[]> {
  await mockLatency();
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  return mockProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brandName.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  );
}

export async function getSearchSuggestions(query: string): Promise<SearchSuggestion[]> {
  await mockLatency(100, 250);
  if (!query.trim()) return [];
  const q = query.toLowerCase();

  const productMatches: SearchSuggestion[] = mockProducts
    .filter((p) => p.name.toLowerCase().includes(q))
    .slice(0, 5)
    .map((p) => ({
      id: p.id,
      type: "product",
      label: p.name,
      slug: p.slug,
      imageUrl: p.images[0]?.url,
    }));

  const categoryMatches: SearchSuggestion[] = mockCategories
    .filter((c) => c.name.toLowerCase().includes(q))
    .slice(0, 3)
    .map((c) => ({ id: c.id, type: "category", label: c.name, slug: c.slug }));

  const brandMatches: SearchSuggestion[] = mockBrands
    .filter((b) => b.name.toLowerCase().includes(q))
    .slice(0, 3)
    .map((b) => ({ id: b.id, type: "brand", label: b.name, slug: b.slug }));

  return [...productMatches, ...categoryMatches, ...brandMatches];
}
