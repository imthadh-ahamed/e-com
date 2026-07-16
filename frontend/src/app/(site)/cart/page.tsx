import type { Metadata } from "next";
import { CartView } from "@/features/cart/components/CartView";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review the items in your cart and proceed to checkout.",
  alternates: { canonical: "/cart" },
};

export default function CartPage() {
  return <CartView />;
}
