"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { BrandCard } from "@/components/ecommerce/BrandCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useFeaturedBrands } from "@/hooks/useBrands";
import { ROUTES } from "@/constants/routes";
import { staggerContainer, staggerItem, viewportOnce } from "@/theme/motion";

export function BrandsSection() {
  const { data: brands, isLoading } = useFeaturedBrands(8);

  return (
    <section className="bg-muted/40">
      <div className="container-page section-y">
        <SectionHeader
          title="Popular Brands"
          subtitle="Shop the brands you trust"
          viewAllHref={ROUTES.brands}
        />
        {isLoading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-40 rounded-xl" />
            ))}
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {brands?.map((brand) => (
              <motion.div key={brand.id} variants={staggerItem}>
                <BrandCard brand={brand} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
