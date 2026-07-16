import { mockLatency } from "@/lib/sleep";
import { mockProducts, findProductBySlug, getProductsByIds } from "@/mock";
import type {
  PaginatedResponse,
  Product,
  ProductFilters,
  ProductSortKey,
} from "@/types";

// NOTE: This service simulates a backend over the local mock dataset.
// To connect a real API, replace the body of each function with the
// corresponding `apiClient.get/post(...)` call — the signatures and
// return shapes (ApiResponse / PaginatedResponse) already match what
// the REST layer is expected to return.

export interface GetProductsParams {
  filters?: ProductFilters;
  sort?: ProductSortKey;
  page?: number;
  pageSize?: number;
}

function applyFilters(products: Product[], filters?: ProductFilters): Product[] {
  if (!filters) return products;
  return products.filter((p) => {
    if (filters.categoryIds?.length && !filters.categoryIds.includes(p.categoryId)) {
      return false;
    }
    if (filters.brandIds?.length && !filters.brandIds.includes(p.brandId)) {
      return false;
    }
    if (filters.minPrice != null && p.price.amount < filters.minPrice) return false;
    if (filters.maxPrice != null && p.price.amount > filters.maxPrice) return false;
    if (filters.minRating != null && p.rating.average < filters.minRating) return false;
    if (filters.availability?.length && !filters.availability.includes(p.availability)) {
      return false;
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (
        !p.name.toLowerCase().includes(q) &&
        !p.brandName.toLowerCase().includes(q) &&
        !p.categoryName.toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    return true;
  });
}

function applySort(products: Product[], sort?: ProductSortKey): Product[] {
  const sorted = [...products];
  switch (sort) {
    case "price_asc":
      return sorted.sort((a, b) => a.price.amount - b.price.amount);
    case "price_desc":
      return sorted.sort((a, b) => b.price.amount - a.price.amount);
    case "newest":
      return sorted.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    case "rating":
      return sorted.sort((a, b) => b.rating.average - a.rating.average);
    case "best_selling":
      return sorted.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
    default:
      return sorted;
  }
}

export async function getProducts(
  params: GetProductsParams = {}
): Promise<PaginatedResponse<Product>> {
  await mockLatency();
  const { filters, sort = "relevance", page = 1, pageSize = 12 } = params;

  const filtered = applyFilters(mockProducts, filters);
  const sorted = applySort(filtered, sort);
  const start = (page - 1) * pageSize;
  const items = sorted.slice(start, start + pageSize);

  return {
    success: true,
    data: items,
    meta: {
      page,
      pageSize,
      totalItems: sorted.length,
      totalPages: Math.max(1, Math.ceil(sorted.length / pageSize)),
    },
  };
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  await mockLatency();
  return findProductBySlug(slug) ?? null;
}

export async function getRelatedProducts(product: Product): Promise<Product[]> {
  await mockLatency(150, 350);
  return getProductsByIds(product.relatedProductIds);
}

export async function getFrequentlyBoughtTogether(product: Product): Promise<Product[]> {
  await mockLatency(150, 350);
  return getProductsByIds(product.frequentlyBoughtWithIds);
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  await mockLatency();
  return mockProducts.filter((p) => p.isFeatured).slice(0, limit);
}

export async function getNewArrivals(limit = 8): Promise<Product[]> {
  await mockLatency();
  return mockProducts.filter((p) => p.isNewArrival).slice(0, limit);
}

export async function getBestSellers(limit = 8): Promise<Product[]> {
  await mockLatency();
  return mockProducts.filter((p) => p.isBestSeller).slice(0, limit);
}

export async function getTrendingProducts(limit = 8): Promise<Product[]> {
  await mockLatency();
  return mockProducts.filter((p) => p.isTrending).slice(0, limit);
}

export async function getFlashDeals(limit = 8): Promise<Product[]> {
  await mockLatency();
  return mockProducts.filter((p) => p.isFlashDeal).slice(0, limit);
}

export async function getRecommendedProducts(limit = 8): Promise<Product[]> {
  await mockLatency();
  return [...mockProducts].sort(() => 0.5 - Math.random()).slice(0, limit);
}

export async function getRecentlyAdded(limit = 8): Promise<Product[]> {
  await mockLatency();
  return [...mockProducts]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
}

export function getPriceBounds(products: Product[]): { min: number; max: number } {
  if (!products.length) return { min: 0, max: 0 };
  const amounts = products.map((p) => p.price.amount);
  return { min: Math.floor(Math.min(...amounts)), max: Math.ceil(Math.max(...amounts)) };
}
