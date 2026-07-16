"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { ProductCarousel } from "@/components/organisms/ProductCarousel";
import { QuickViewModal } from "@/components/ecommerce/QuickViewModal";
import type { Product } from "@/types";

interface HomeProductSectionProps {
  title: string;
  subtitle?: string;
  viewAllHref?: string;
  products: Product[] | undefined;
  isLoading: boolean;
}

export function HomeProductSection({
  title,
  subtitle,
  viewAllHref,
  products,
  isLoading,
}: HomeProductSectionProps) {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  if (!isLoading && !products?.length) return null;

  return (
    <section className="container-page section-y">
      <SectionHeader title={title} subtitle={subtitle} viewAllHref={viewAllHref} />
      <ProductCarousel
        products={products ?? []}
        isLoading={isLoading}
        onQuickView={setQuickViewProduct}
      />
      <QuickViewModal product={quickViewProduct} onOpenChange={() => setQuickViewProduct(null)} />
    </section>
  );
}
