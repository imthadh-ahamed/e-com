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
import { useCategory } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";
import type { Product, ProductSortKey, ProductViewMode } from "@/types";

const PAGE_SIZE = 12;

export function CategoryDetailView({ slug }: { slug: string }) {
  const { data: category, isLoading: categoryLoading } = useCategory(slug);
  const [sort, setSort] = useState<ProductSortKey>("relevance");
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<ProductViewMode>("grid");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const { data, isLoading } = useProducts({
    filters: category ? { categoryIds: [category.id] } : undefined,
    sort,
    page,
    pageSize: PAGE_SIZE,
  });

  if (!categoryLoading && !category) {
    return (
      <div className="container-page section-y">
        <EmptyState title="Category not found" description="This category may no longer exist." />
      </div>
    );
  }

  return (
    <div className="container-page section-y">
      <Breadcrumbs items={[{ label: "Categories", href: "/categories" }, { label: category?.name ?? "" }]} />

      {category && (
        <div className="relative mt-4 mb-8 flex h-48 items-end overflow-hidden rounded-2xl bg-muted sm:h-64">
          <Image src={category.imageUrl} alt={category.name} fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="relative p-6 text-white sm:p-8">
            <h1 className="text-2xl font-bold sm:text-4xl">{category.name}</h1>
            <p className="mt-2 max-w-xl text-white/85">{category.description}</p>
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
        isLoading={isLoading || categoryLoading}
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
