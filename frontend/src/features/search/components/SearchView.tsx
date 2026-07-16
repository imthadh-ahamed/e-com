"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search as SearchIcon } from "lucide-react";
import { SearchBox } from "@/components/molecules/SearchBox";
import { ProductGrid } from "@/components/ecommerce/ProductGrid";
import { SortDropdown } from "@/components/ecommerce/SortDropdown";
import { ViewModeToggle } from "@/components/ecommerce/ViewModeToggle";
import { QuickViewModal } from "@/components/ecommerce/QuickViewModal";
import { EmptyState } from "@/components/molecules/EmptyState";
import { useSearchResults } from "@/hooks/useSearch";
import type { Product, ProductSortKey, ProductViewMode } from "@/types";

function sortProducts(products: Product[], sort: ProductSortKey): Product[] {
  const sorted = [...products];
  switch (sort) {
    case "price_asc":
      return sorted.sort((a, b) => a.price.amount - b.price.amount);
    case "price_desc":
      return sorted.sort((a, b) => b.price.amount - a.price.amount);
    case "rating":
      return sorted.sort((a, b) => b.rating.average - a.rating.average);
    case "newest":
      return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    default:
      return sorted;
  }
}

export function SearchView() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const { data: results = [], isLoading } = useSearchResults(query);
  const [sort, setSort] = useState<ProductSortKey>("relevance");
  const [viewMode, setViewMode] = useState<ProductViewMode>("grid");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const sortedResults = sortProducts(results, sort);

  return (
    <div className="container-page section-y">
      <div className="mx-auto mb-8 max-w-2xl">
        <SearchBox autoFocus />
      </div>

      {!query.trim() ? (
        <EmptyState
          icon={SearchIcon}
          title="Search Huebox"
          description="Start typing to find products, categories, and brands."
        />
      ) : (
        <>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              {isLoading
                ? "Searching..."
                : `${sortedResults.length} result${sortedResults.length === 1 ? "" : "s"} for "${query}"`}
            </p>
            <div className="flex items-center gap-3">
              <SortDropdown value={sort} onChange={setSort} />
              <ViewModeToggle value={viewMode} onChange={setViewMode} />
            </div>
          </div>
          <ProductGrid
            products={sortedResults}
            viewMode={viewMode}
            isLoading={isLoading}
            onQuickView={setQuickViewProduct}
          />
        </>
      )}

      <QuickViewModal product={quickViewProduct} onOpenChange={() => setQuickViewProduct(null)} />
    </div>
  );
}
