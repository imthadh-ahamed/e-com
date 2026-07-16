"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, X } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { QuantitySelector } from "@/components/atoms/QuantitySelector";
import { EmptyState } from "@/components/molecules/EmptyState";
import { useCart } from "@/hooks/useCart";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCartDrawerOpen } from "@/store/slices/uiSlice";
import { formatCurrency } from "@/utils/format";
import { ROUTES } from "@/constants/routes";

export function CartDrawer() {
  const isOpen = useAppSelector((state) => state.ui.isCartDrawerOpen);
  const dispatch = useAppDispatch();
  const { activeItems, totals, updateQuantity, removeItem } = useCart();

  return (
    <Sheet open={isOpen} onOpenChange={(open) => dispatch(setCartDrawerOpen(open))}>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Your Cart ({activeItems.length})</SheetTitle>
        </SheetHeader>
        {activeItems.length === 0 ? (
          <div className="px-4">
            <EmptyState
              icon={ShoppingBag}
              title="Your cart is empty"
              description="Browse our products and add items you love."
              action={
                <Button asChild onClick={() => dispatch(setCartDrawerOpen(false))}>
                  <Link href={ROUTES.products}>Start Shopping</Link>
                </Button>
              }
            />
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4">
              <ul className="flex flex-col divide-y divide-border">
                {activeItems.map((item) => (
                  <li key={item.id} className="flex gap-3 py-4">
                    <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted">
                      <Image src={item.imageUrl} alt={item.name} fill sizes="80px" className="object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col gap-1">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={ROUTES.product(item.slug)}
                          onClick={() => dispatch(setCartDrawerOpen(false))}
                          className="line-clamp-2 text-sm font-medium text-foreground hover:text-primary"
                        >
                          {item.name}
                        </Link>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-muted-foreground hover:text-destructive"
                          aria-label="Remove item"
                        >
                          <X className="size-4" />
                        </button>
                      </div>
                      {item.selectedVariants.length > 0 && (
                        <p className="text-xs text-muted-foreground">
                          {item.selectedVariants.map((v) => v.optionLabel).join(" / ")}
                        </p>
                      )}
                      <div className="mt-1 flex items-center justify-between">
                        <QuantitySelector
                          quantity={item.quantity}
                          max={item.maxQuantity}
                          onChange={(q) => updateQuantity(item.id, q)}
                        />
                        <span className="text-sm font-semibold text-foreground">
                          {formatCurrency(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <SheetFooter className="border-t border-border pt-4">
              <div className="mb-3 flex items-center justify-between text-base font-semibold text-foreground">
                <span>Subtotal</span>
                <span>{formatCurrency(totals.subtotal)}</span>
              </div>
              <Button asChild size="lg" onClick={() => dispatch(setCartDrawerOpen(false))}>
                <Link href={ROUTES.cart}>View Cart & Checkout</Link>
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
