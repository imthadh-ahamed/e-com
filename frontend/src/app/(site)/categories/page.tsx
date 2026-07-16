import type { Metadata } from "next";
import { CategoriesView } from "@/features/categories/components/CategoriesView";

export const metadata: Metadata = {
  title: "Shop by Category",
  description: "Browse all product categories available on Huebox.",
  alternates: { canonical: "/categories" },
};

export default function CategoriesPage() {
  return <CategoriesView />;
}
