"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/molecules/EmptyState";
import { ShoppingBag } from "lucide-react";
import { CheckoutStepper } from "@/features/checkout/components/CheckoutStepper";
import { AddressForm } from "@/features/checkout/components/AddressForm";
import { DeliveryStep } from "@/features/checkout/components/DeliveryStep";
import { PaymentStep } from "@/features/checkout/components/PaymentStep";
import { ReviewStep } from "@/features/checkout/components/ReviewStep";
import { OrderSummarySidebar } from "@/features/checkout/components/OrderSummarySidebar";
import { useCheckout } from "@/hooks/useCheckout";
import { useCart } from "@/hooks/useCart";
import { ROUTES } from "@/constants/routes";

export function CheckoutView() {
  const router = useRouter();
  const { activeItems, totals, shippingMethods, selectedShippingMethod, selectShippingMethod } = useCart();
  const {
    steps,
    currentStep,
    currentStepIndex,
    goToNextStep,
    goToStep,
    shippingAddress,
    setShippingAddress,
    billingAddress,
    setBillingAddress,
    billingSameAsShipping,
    setBillingSameAsShipping,
    paymentMethod,
    setPaymentMethod,
    placeOrder,
    isPlacingOrder,
  } = useCheckout();

  useEffect(() => {
    if (activeItems.length === 0 && !isPlacingOrder) {
      router.replace(ROUTES.cart);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeItems.length]);

  if (activeItems.length === 0) {
    return (
      <div className="container-page section-y">
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Add items to your cart before proceeding to checkout."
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
    <div className="container-page section-y">
      <h1 className="mb-6 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        Checkout
      </h1>
      <div className="mb-8 overflow-x-auto">
        <CheckoutStepper
          steps={steps}
          currentStepIndex={currentStepIndex}
          onStepClick={(index) => goToStep(steps[index])}
        />
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="rounded-2xl border border-border bg-card p-6">
          {currentStep === "shipping" && (
            <>
              <h2 className="mb-5 text-lg font-semibold text-foreground">Shipping Address</h2>
              <AddressForm
                defaultValues={shippingAddress ?? undefined}
                onSubmit={(address) => {
                  setShippingAddress(address);
                  goToNextStep();
                }}
              />
            </>
          )}

          {currentStep === "billing" && (
            <>
              <h2 className="mb-5 text-lg font-semibold text-foreground">Billing Address</h2>
              <label className="mb-5 flex items-center gap-2.5 text-sm">
                <Checkbox
                  checked={billingSameAsShipping}
                  onCheckedChange={(checked) => setBillingSameAsShipping(Boolean(checked))}
                />
                Same as shipping address
              </label>
              {billingSameAsShipping ? (
                <Button size="lg" onClick={goToNextStep}>
                  Continue to Delivery
                </Button>
              ) : (
                <AddressForm
                  defaultValues={billingAddress ?? undefined}
                  onSubmit={(address) => {
                    setBillingAddress(address);
                    goToNextStep();
                  }}
                  submitLabel="Continue to Delivery"
                />
              )}
            </>
          )}

          {currentStep === "delivery" && (
            <>
              <h2 className="mb-5 text-lg font-semibold text-foreground">Delivery Method</h2>
              <DeliveryStep
                methods={shippingMethods}
                selectedId={selectedShippingMethod.id}
                onSelect={selectShippingMethod}
                onContinue={goToNextStep}
              />
            </>
          )}

          {currentStep === "payment" && (
            <>
              <h2 className="mb-5 text-lg font-semibold text-foreground">Payment Method</h2>
              <PaymentStep
                paymentMethod={paymentMethod}
                onSelectMethod={setPaymentMethod}
                onContinue={goToNextStep}
              />
            </>
          )}

          {currentStep === "review" && shippingAddress && (
            <>
              <h2 className="mb-5 text-lg font-semibold text-foreground">Review Your Order</h2>
              <ReviewStep
                shippingAddress={shippingAddress}
                billingAddress={billingSameAsShipping ? shippingAddress : (billingAddress ?? shippingAddress)}
                shippingMethod={selectedShippingMethod}
                paymentMethod={paymentMethod}
                onPlaceOrder={() => placeOrder()}
                isPlacingOrder={isPlacingOrder}
              />
            </>
          )}
        </div>

        <OrderSummarySidebar items={activeItems} totals={totals} />
      </div>
    </div>
  );
}
