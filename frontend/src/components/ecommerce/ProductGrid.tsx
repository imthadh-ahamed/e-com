import { ProductCard } from "@/components/ecommerce/ProductCard";
import { ProductCardSkeleton } from "@/components/ecommerce/ProductCardSkeleton";
import { EmptyState } from "@/components/molecules/EmptyState";
import { PackageSearch } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product, ProductViewMode } from "@/types";

interface ProductGridProps {
  products: Product[];
  viewMode?: ProductViewMode;
  isLoading?: boolean;
  skeletonCount?: number;
  onQuickView?: (product: Product) => void;
}

export function ProductGrid({
  products,
  viewMode = "grid",
  isLoading,
  skeletonCount = 8,
  onQuickView,
}: ProductGridProps) {
  const containerClass =
    viewMode === "grid"
      ? "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
      : "flex flex-col gap-4";

  if (isLoading) {
    return (
      <div className={containerClass}>
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <ProductCardSkeleton key={i} viewMode={viewMode} />
        ))}
      </div>
    );
  }

  if (!products.length) {
    return (
      <EmptyState
        icon={PackageSearch}
        title="No products found"
        description="Try adjusting your filters or search terms to find what you're looking for."
      />
    );
  }

  return (
    <div className={cn(containerClass)}>
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          viewMode={viewMode}
          onQuickView={onQuickView}
          priority={index < 4}
        />
      ))}
    </div>
  );
}
