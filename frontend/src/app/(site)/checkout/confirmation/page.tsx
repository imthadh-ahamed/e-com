import type { Metadata } from "next";
import { Suspense } from "react";
import { ConfirmationView } from "@/features/checkout/components/ConfirmationView";

export const metadata: Metadata = {
  title: "Order Confirmed",
  robots: { index: false, follow: false },
};

export default function ConfirmationPage() {
  return (
    <Suspense fallback={null}>
      <ConfirmationView />
    </Suspense>
  );
}
