"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, X, BookmarkPlus, Bookmark, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { QuantitySelector } from "@/components/atoms/QuantitySelector";
import { PromoCodeInput } from "@/components/molecules/PromoCodeInput";
import { EmptyState } from "@/components/molecules/EmptyState";
import { HomeProductSection } from "@/features/home/components/HomeProductSection";
import { useCart } from "@/hooks/useCart";
import { useRecommendedProducts } from "@/hooks/useProducts";
import { formatCurrency } from "@/utils/format";
import { FREE_SHIPPING_THRESHOLD } from "@/constants/site";
import { ROUTES } from "@/constants/routes";

export function CartView() {
  const {
    activeItems,
    savedItems,
    totals,
    appliedCoupon,
    appliedGiftCard,
    shippingMethods,
    selectedShippingMethod,
    updateQuantity,
    removeItem,
    toggleSaved,
    selectShippingMethod,
    applyCoupon,
    isApplyingCoupon,
    removeCoupon,
    applyGiftCard,
    isApplyingGiftCard,
    removeGiftCard,
  } = useCart();
  const recommended = useRecommendedProducts(4);

  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.subtotal);

  if (activeItems.length === 0 && savedItems.length === 0) {
    return (
      <div className="container-page section-y">
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Looks like you haven't added anything yet. Explore our catalogue to find something you'll love."
          action={
            <Button asChild>
              <Link href={ROUTES.products}>Start Shopping</Link>
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <>
    <div className="container-page section-y">
      <h1 className="mb-6 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        Shopping Cart
      </h1>

      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="flex flex-col gap-8">
          {amountToFreeShipping > 0 && (
            <div className="flex items-center gap-2 rounded-lg bg-info/10 px-4 py-3 text-sm text-info">
              <Truck className="size-4" />
              Add {formatCurrency(amountToFreeShipping)} more to qualify for free shipping.
            </div>
          )}

          {activeItems.length > 0 && (
            <ul className="flex flex-col divide-y divide-border">
              {activeItems.map((item) => (
                <li key={item.id} className="flex gap-4 py-5">
                  <div className="relative size-24 shrink-0 overflow-hidden rounded-lg bg-muted sm:size-28">
                    <Image src={item.imageUrl} alt={item.name} fill sizes="112px" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link href={ROUTES.product(item.slug)} className="font-medium text-foreground hover:text-primary">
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
                      <p className="text-sm text-muted-foreground">
                        {item.selectedVariants.map((v) => v.optionLabel).join(" / ")}
                      </p>
                    )}
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                      <QuantitySelector
                        quantity={item.quantity}
                        max={item.maxQuantity}
                        onChange={(q) => updateQuantity(item.id, q)}
                      />
                      <span className="font-semibold text-foreground">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                    <button
                      onClick={() => toggleSaved(item.id)}
                      className="mt-2 flex w-fit items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
                    >
                      <BookmarkPlus className="size-3.5" /> Save for later
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {savedItems.length > 0 && (
            <div>
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
                <Bookmark className="size-4.5" /> Saved for Later ({savedItems.length})
              </h2>
              <ul className="flex flex-col divide-y divide-border">
                {savedItems.map((item) => (
                  <li key={item.id} className="flex gap-4 py-5">
                    <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted">
                      <Image src={item.imageUrl} alt={item.name} fill sizes="80px" className="object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <Link href={ROUTES.product(item.slug)} className="font-medium text-foreground hover:text-primary">
                          {item.name}
                        </Link>
                        <p className="mt-1 text-sm text-muted-foreground">{formatCurrency(item.unitPrice)}</p>
                      </div>
                      <div className="flex gap-3">
                        <Button size="sm" variant="outline" onClick={() => toggleSaved(item.id)}>
                          Move to Cart
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => removeItem(item.id)}>
                          Remove
                        </Button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {activeItems.length > 0 && (
          <div className="flex h-fit flex-col gap-5 rounded-2xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">Order Summary</h2>

            <div>
              <p className="mb-2 text-sm font-medium text-foreground">Shipping Method</p>
              <div className="flex flex-col gap-2">
                {shippingMethods.map((method) => (
                  <label
                    key={method.id}
                    className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-input px-3 py-2.5 text-sm has-checked:border-primary has-checked:bg-primary/5"
                  >
                    <span className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="shipping-method"
                        className="accent-primary"
                        checked={method.id === selectedShippingMethod.id}
                        onChange={() => selectShippingMethod(method.id)}
                      />
                      <span>
                        <span className="block font-medium text-foreground">{method.name}</span>
                        <span className="text-xs text-muted-foreground">{method.estimatedDays}</span>
                      </span>
                    </span>
                    <span className="font-medium text-foreground">{formatCurrency(method.price)}</span>
                  </label>
                ))}
              </div>
            </div>

            <Separator />

            <PromoCodeInput
              label="Coupon code"
              placeholder="Coupon code"
              onApply={applyCoupon}
              isLoading={isApplyingCoupon}
              applied={
                appliedCoupon
                  ? { code: appliedCoupon.code, detail: `-${formatCurrency(appliedCoupon.discountAmount)}` }
                  : null
              }
              onRemove={removeCoupon}
            />
            <PromoCodeInput
              label="Gift card"
              placeholder="Gift card code"
              onApply={applyGiftCard}
              isLoading={isApplyingGiftCard}
              applied={
                appliedGiftCard
                  ? { code: appliedGiftCard.code, detail: `${formatCurrency(appliedGiftCard.balanceApplied)} applied` }
                  : null
              }
              onRemove={removeGiftCard}
            />

            <Separator />

            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>{formatCurrency(totals.subtotal)}</span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-success">
                  <span>Discount</span>
                  <span>-{formatCurrency(totals.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>{totals.shipping === 0 ? "Free" : formatCurrency(totals.shipping)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Estimated Tax</span>
                <span>{formatCurrency(totals.tax)}</span>
              </div>
              <Separator className="my-1" />
              <div className="flex justify-between text-base font-semibold text-foreground">
                <span>Total</span>
                <span>{formatCurrency(totals.total)}</span>
              </div>
            </div>

            <Button size="lg" asChild>
              <Link href={ROUTES.checkout}>Proceed to Checkout</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
    <HomeProductSection
      title="You Might Also Like"
      products={recommended.data}
      isLoading={recommended.isLoading}
    />
    </>
  );
}
