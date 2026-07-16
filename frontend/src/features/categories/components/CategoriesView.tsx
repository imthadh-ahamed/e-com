"use client";

import { motion } from "framer-motion";
import { Breadcrumbs } from "@/components/molecules/Breadcrumbs";
import { CategoryCard } from "@/components/ecommerce/CategoryCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useCategories } from "@/hooks/useCategories";
import { staggerContainer, staggerItem } from "@/theme/motion";

export function CategoriesView() {
  const { data: categories, isLoading } = useCategories();

  return (
    <div className="container-page section-y">
      <Breadcrumbs items={[{ label: "Categories" }]} />
      <h1 className="mt-4 mb-8 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        Shop by Category
      </h1>
      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="aspect-4/3 rounded-xl" />
          ))}
        </div>
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          {categories?.map((category) => (
            <motion.div key={category.id} variants={staggerItem}>
              <CategoryCard category={category} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
