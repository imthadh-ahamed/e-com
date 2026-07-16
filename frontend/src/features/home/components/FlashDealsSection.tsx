"use client";

import { useState } from "react";
import { Zap } from "lucide-react";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { CountdownTimer } from "@/components/molecules/CountdownTimer";
import { ProductCarousel } from "@/components/organisms/ProductCarousel";
import { QuickViewModal } from "@/components/ecommerce/QuickViewModal";
import { useFlashDeals } from "@/hooks/useProducts";
import { ROUTES } from "@/constants/routes";
import type { Product } from "@/types";

export function FlashDealsSection() {
  const { data: deals, isLoading } = useFlashDeals(8);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const endsAt = deals?.[0]?.flashDealEndsAt;

  if (!isLoading && !deals?.length) return null;

  return (
    <section className="bg-gradient-to-r from-primary/10 via-transparent to-transparent">
      <div className="container-page section-y">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            title="Flash Deals"
            subtitle="Grab these limited-time offers before they're gone"
            viewAllHref={ROUTES.offers}
            className="mb-0"
          />
          {endsAt && (
            <div className="flex items-center gap-3">
              <Zap className="size-5 text-primary" />
              <CountdownTimer targetDate={endsAt} />
            </div>
          )}
        </div>
        <ProductCarousel products={deals ?? []} isLoading={isLoading} onQuickView={setQuickViewProduct} />
        <QuickViewModal product={quickViewProduct} onOpenChange={() => setQuickViewProduct(null)} />
      </div>
    </section>
  );
}
