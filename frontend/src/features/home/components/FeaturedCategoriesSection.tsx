"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { CategoryCard } from "@/components/ecommerce/CategoryCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useFeaturedCategories } from "@/hooks/useCategories";
import { ROUTES } from "@/constants/routes";
import { staggerContainer, staggerItem, viewportOnce } from "@/theme/motion";

export function FeaturedCategoriesSection() {
  const { data: categories, isLoading } = useFeaturedCategories(6);

  return (
    <section className="container-page section-y">
      <SectionHeader
        title="Shop by Category"
        subtitle="Explore our most popular collections"
        viewAllHref={ROUTES.categories}
      />
      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="aspect-4/3 rounded-xl" />
          ))}
        </div>
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
        >
          {categories?.map((category) => (
            <motion.div key={category.id} variants={staggerItem}>
              <CategoryCard category={category} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
}
