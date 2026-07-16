"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export function ConfirmationView() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order");
  const [estimatedDelivery] = useState(() => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000));

  return (
    <div className="container-page section-y flex flex-col items-center text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-success/10">
        <CheckCircle2 className="size-8 text-success" />
      </div>
      <h1 className="mt-6 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        Thank you for your order!
      </h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        {orderNumber
          ? `Your order #${orderNumber} has been placed successfully.`
          : "Your order has been placed successfully."}{" "}
        A confirmation email is on its way.
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        Estimated delivery:{" "}
        {estimatedDelivery.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
      </p>
      <div className="mt-8 flex gap-3">
        <Button asChild>
          <Link href={ROUTES.products}>Continue Shopping</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href={ROUTES.orders}>View Orders</Link>
        </Button>
      </div>
    </div>
  );
}
