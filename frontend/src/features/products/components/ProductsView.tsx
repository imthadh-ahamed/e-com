"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Breadcrumbs } from "@/components/molecules/Breadcrumbs";
import { PaginationControl } from "@/components/molecules/PaginationControl";
import { ProductGrid } from "@/components/ecommerce/ProductGrid";
import { ProductFilters } from "@/components/ecommerce/ProductFilters";
import { SortDropdown } from "@/components/ecommerce/SortDropdown";
import { ViewModeToggle } from "@/components/ecommerce/ViewModeToggle";
import { QuickViewModal } from "@/components/ecommerce/QuickViewModal";
import { useProducts } from "@/hooks/useProducts";
import { getPriceBounds } from "@/services/product.service";
import { mockProducts } from "@/mock";
import type { Product, ProductFilters as ProductFiltersType, ProductSortKey, ProductViewMode } from "@/types";

const PAGE_SIZE = 12;

export function ProductsView() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");
  const initialBrand = searchParams.get("brand");
  const initialSort = searchParams.get("sort") as ProductSortKey | null;
  const initialSearch = searchParams.get("q");

  const [filters, setFilters] = useState<ProductFiltersType>({
    categoryIds: initialCategory ? [initialCategory] : undefined,
    brandIds: initialBrand ? [initialBrand] : undefined,
    search: initialSearch ?? undefined,
  });
  const [sort, setSort] = useState<ProductSortKey>(initialSort ?? "relevance");
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<ProductViewMode>("grid");
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const priceBounds = useMemo(() => getPriceBounds(mockProducts), []);

  const { data, isLoading } = useProducts({ filters, sort, page, pageSize: PAGE_SIZE });

  const handleFilterChange = (next: ProductFiltersType) => {
    setFilters(next);
    setPage(1);
  };

  return (
    <div className="container-page section-y">
      <Breadcrumbs items={[{ label: "Products" }]} />
      <div className="mt-4 mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            All Products
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {isLoading ? "Loading products..." : `${data?.meta.totalItems ?? 0} products found`}
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <ProductFilters filters={filters} onChange={handleFilterChange} priceBounds={priceBounds} />
        </aside>

        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <Button
              variant="outline"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsFilterSheetOpen(true)}
            >
              <SlidersHorizontal className="size-4" /> Filters
            </Button>
            <div className="ml-auto flex items-center gap-3">
              <SortDropdown value={sort} onChange={setSort} />
              <ViewModeToggle value={viewMode} onChange={setViewMode} />
            </div>
          </div>

          <ProductGrid
            products={data?.data ?? []}
            viewMode={viewMode}
            isLoading={isLoading}
            skeletonCount={PAGE_SIZE}
            onQuickView={setQuickViewProduct}
          />

          {data && data.meta.totalPages > 1 && (
            <div className="mt-10">
              <PaginationControl page={page} totalPages={data.meta.totalPages} onPageChange={setPage} />
            </div>
          )}
        </div>
      </div>

      <Sheet open={isFilterSheetOpen} onOpenChange={setIsFilterSheetOpen}>
        <SheetContent side="left" className="w-full overflow-y-auto sm:max-w-sm">
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
          </SheetHeader>
          <div className="px-4 pb-8">
            <ProductFilters filters={filters} onChange={handleFilterChange} priceBounds={priceBounds} />
          </div>
        </SheetContent>
      </Sheet>

      <QuickViewModal product={quickViewProduct} onOpenChange={() => setQuickViewProduct(null)} />
    </div>
  );
}
