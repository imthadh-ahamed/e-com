import type { Metadata } from "next";
import { BrandsView } from "@/features/brands/components/BrandsView";

export const metadata: Metadata = {
  title: "Shop by Brand",
  description: "Discover top brands available on Huebox.",
  alternates: { canonical: "/brands" },
};

export default function BrandsPage() {
  return <BrandsView />;
}
