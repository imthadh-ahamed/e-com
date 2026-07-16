import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/query-keys";
import { productService, reviewService } from "@/services";
import type { Product } from "@/types";

export function useProduct(slug: string) {
  return useQuery({
    queryKey: QUERY_KEYS.products.detail(slug),
    queryFn: () => productService.getProductBySlug(slug),
    enabled: Boolean(slug),
  });
}

export function useRelatedProducts(product: Product | null | undefined) {
  return useQuery({
    queryKey: QUERY_KEYS.products.related(product?.id ?? ""),
    queryFn: () => productService.getRelatedProducts(product as Product),
    enabled: Boolean(product),
  });
}

export function useFrequentlyBoughtTogether(product: Product | null | undefined) {
  return useQuery({
    queryKey: [...QUERY_KEYS.products.related(product?.id ?? ""), "fbt"],
    queryFn: () => productService.getFrequentlyBoughtTogether(product as Product),
    enabled: Boolean(product),
  });
}

export function useProductReviews(productId: string | undefined) {
  return useQuery({
    queryKey: QUERY_KEYS.reviews.byProduct(productId ?? ""),
    queryFn: () => reviewService.getProductReviews(productId as string),
    enabled: Boolean(productId),
  });
}
