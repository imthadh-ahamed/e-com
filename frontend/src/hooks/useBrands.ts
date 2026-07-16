import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/query-keys";
import { brandService } from "@/services";

export function useBrands() {
  return useQuery({
    queryKey: QUERY_KEYS.brands.all,
    queryFn: () => brandService.getBrands(),
  });
}

export function useFeaturedBrands(limit?: number) {
  return useQuery({
    queryKey: [...QUERY_KEYS.brands.all, "featured", limit],
    queryFn: () => brandService.getFeaturedBrands(limit),
  });
}

export function useBrand(slug: string) {
  return useQuery({
    queryKey: QUERY_KEYS.brands.detail(slug),
    queryFn: () => brandService.getBrandBySlug(slug),
    enabled: Boolean(slug),
  });
}
