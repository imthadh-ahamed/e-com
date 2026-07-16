"use client";

import { useState } from "react";
import Image from "next/image";
import { Breadcrumbs } from "@/components/molecules/Breadcrumbs";
import { ProductGrid } from "@/components/ecommerce/ProductGrid";
import { SortDropdown } from "@/components/ecommerce/SortDropdown";
import { ViewModeToggle } from "@/components/ecommerce/ViewModeToggle";
import { PaginationControl } from "@/components/molecules/PaginationControl";
import { QuickViewModal } from "@/components/ecommerce/QuickViewModal";
import { EmptyState } from "@/components/molecules/EmptyState";
import { useBrand } from "@/hooks/useBrands";
import { useProducts } from "@/hooks/useProducts";
import type { Product, ProductSortKey, ProductViewMode } from "@/types";

const PAGE_SIZE = 12;

export function BrandDetailView({ slug }: { slug: string }) {
  const { data: brand, isLoading: brandLoading } = useBrand(slug);
  const [sort, setSort] = useState<ProductSortKey>("relevance");
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<ProductViewMode>("grid");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const { data, isLoading } = useProducts({
    filters: brand ? { brandIds: [brand.id] } : undefined,
    sort,
    page,
    pageSize: PAGE_SIZE,
  });

  if (!brandLoading && !brand) {
    return (
      <div className="container-page section-y">
        <EmptyState title="Brand not found" description="This brand may no longer exist." />
      </div>
    );
  }

  return (
    <div className="container-page section-y">
      <Breadcrumbs items={[{ label: "Brands", href: "/brands" }, { label: brand?.name ?? "" }]} />

      {brand && (
        <div className="mt-4 mb-8 flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 text-center sm:flex-row sm:text-left">
          <div className="relative size-20 shrink-0 overflow-hidden rounded-full">
            <Image src={brand.logoUrl} alt={brand.name} fill sizes="80px" className="object-cover" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{brand.name}</h1>
            <p className="mt-1 text-muted-foreground">{brand.description}</p>
          </div>
        </div>
      )}

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {isLoading ? "Loading..." : `${data?.meta.totalItems ?? 0} products`}
        </p>
        <div className="flex items-center gap-3">
          <SortDropdown value={sort} onChange={setSort} />
          <ViewModeToggle value={viewMode} onChange={setViewMode} />
        </div>
      </div>

      <ProductGrid
        products={data?.data ?? []}
        viewMode={viewMode}
        isLoading={isLoading || brandLoading}
        skeletonCount={PAGE_SIZE}
        onQuickView={setQuickViewProduct}
      />

      {data && data.meta.totalPages > 1 && (
        <div className="mt-10">
          <PaginationControl page={page} totalPages={data.meta.totalPages} onPageChange={setPage} />
        </div>
      )}

      <QuickViewModal product={quickViewProduct} onOpenChange={() => setQuickViewProduct(null)} />
    </div>
  );
}
