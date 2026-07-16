import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsView } from "@/features/products/components/ProductsView";

export const metadata: Metadata = {
  title: "Shop All Products",
  description: "Browse our full catalogue of electronics, fashion, home goods, and more.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <Suspense fallback={null}>
      <ProductsView />
    </Suspense>
  );
}
