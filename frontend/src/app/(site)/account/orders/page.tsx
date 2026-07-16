import type { Metadata } from "next";
import { OrderHistoryView } from "@/features/account/components/OrderHistoryView";

export const metadata: Metadata = {
  title: "Order History",
  robots: { index: false, follow: false },
};

export default function OrderHistoryPage() {
  return <OrderHistoryView />;
}
