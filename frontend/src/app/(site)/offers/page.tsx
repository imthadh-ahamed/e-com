import type { Metadata } from "next";
import { OffersView } from "@/features/home/components/OffersView";

export const metadata: Metadata = {
  title: "Current Offers & Deals",
  description: "Explore limited-time offers, promo codes, and seasonal deals on Huebox.",
  alternates: { canonical: "/offers" },
};

export default function OffersPage() {
  return <OffersView />;
}
