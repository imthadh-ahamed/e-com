import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchView } from "@/features/search/components/SearchView";

export const metadata: Metadata = {
  title: "Search",
  description: "Search for products, categories, and brands on Huebox.",
  alternates: { canonical: "/search" },
};

export default function SearchPage() {
  return (
    <Suspense fallback={null}>
      <SearchView />
    </Suspense>
  );
}
