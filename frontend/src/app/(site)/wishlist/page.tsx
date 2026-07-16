import type { Metadata } from "next";
import { WishlistView } from "@/features/wishlist/components/WishlistView";

export const metadata: Metadata = {
  title: "My Wishlist",
  description: "View and manage the products you've saved to your wishlist.",
  alternates: { canonical: "/wishlist" },
};

export default function WishlistPage() {
  return <WishlistView />;
}
