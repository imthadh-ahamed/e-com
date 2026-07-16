import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/query-keys";
import { categoryService } from "@/services";

export function useCategories() {
  return useQuery({
    queryKey: QUERY_KEYS.categories.all,
    queryFn: () => categoryService.getCategories(),
  });
}

export function useFeaturedCategories(limit?: number) {
  return useQuery({
    queryKey: [...QUERY_KEYS.categories.all, "featured", limit],
    queryFn: () => categoryService.getFeaturedCategories(limit),
  });
}

export function useCategory(slug: string) {
  return useQuery({
    queryKey: QUERY_KEYS.categories.detail(slug),
    queryFn: () => categoryService.getCategoryBySlug(slug),
    enabled: Boolean(slug),
  });
}
