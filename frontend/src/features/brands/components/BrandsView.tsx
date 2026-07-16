"use client";

import { motion } from "framer-motion";
import { Breadcrumbs } from "@/components/molecules/Breadcrumbs";
import { BrandCard } from "@/components/ecommerce/BrandCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useBrands } from "@/hooks/useBrands";
import { staggerContainer, staggerItem } from "@/theme/motion";

export function BrandsView() {
  const { data: brands, isLoading } = useBrands();

  return (
    <div className="container-page section-y">
      <Breadcrumbs items={[{ label: "Brands" }]} />
      <h1 className="mt-4 mb-8 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        Popular Brands
      </h1>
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
          animate="visible"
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
  );
}
