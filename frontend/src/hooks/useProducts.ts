import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/query-keys";
import { productService } from "@/services";
import type { GetProductsParams } from "@/services/product.service";

export function useProducts(params: GetProductsParams = {}) {
  return useQuery({
    queryKey: QUERY_KEYS.products.list(params),
    queryFn: () => productService.getProducts(params),
    placeholderData: keepPreviousData,
  });
}

export function useFeaturedProducts(limit?: number) {
  return useQuery({
    queryKey: [...QUERY_KEYS.products.all, "featured", limit],
    queryFn: () => productService.getFeaturedProducts(limit),
  });
}

export function useNewArrivals(limit?: number) {
  return useQuery({
    queryKey: [...QUERY_KEYS.products.all, "new-arrivals", limit],
    queryFn: () => productService.getNewArrivals(limit),
  });
}

export function useBestSellers(limit?: number) {
  return useQuery({
    queryKey: [...QUERY_KEYS.products.all, "best-sellers", limit],
    queryFn: () => productService.getBestSellers(limit),
  });
}

export function useTrendingProducts(limit?: number) {
  return useQuery({
    queryKey: [...QUERY_KEYS.products.all, "trending", limit],
    queryFn: () => productService.getTrendingProducts(limit),
  });
}

export function useFlashDeals(limit?: number) {
  return useQuery({
    queryKey: [...QUERY_KEYS.products.all, "flash-deals", limit],
    queryFn: () => productService.getFlashDeals(limit),
  });
}

export function useRecommendedProducts(limit?: number) {
  return useQuery({
    queryKey: [...QUERY_KEYS.products.all, "recommended", limit],
    queryFn: () => productService.getRecommendedProducts(limit),
  });
}

export function useRecentlyAdded(limit?: number) {
  return useQuery({
    queryKey: [...QUERY_KEYS.products.all, "recently-added", limit],
    queryFn: () => productService.getRecentlyAdded(limit),
  });
}
