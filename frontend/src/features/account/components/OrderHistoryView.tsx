"use client";

import Link from "next/link";
import { PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/molecules/Breadcrumbs";
import { EmptyState } from "@/components/molecules/EmptyState";
import { ROUTES } from "@/constants/routes";

export function OrderHistoryView() {
  return (
    <div className="container-page section-y">
      <Breadcrumbs items={[{ label: "My Account", href: ROUTES.account }, { label: "Order History" }]} />
      <h1 className="mt-4 mb-8 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        Order History
      </h1>
      <EmptyState
        icon={PackageSearch}
        title="No orders yet"
        description="Your order history will appear here once you place your first order."
        action={
          <Button asChild>
            <Link href={ROUTES.products}>Start Shopping</Link>
          </Button>
        }
      />
    </div>
  );
}
