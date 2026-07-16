import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { checkoutService } from "@/services";
import { useCart } from "@/hooks/useCart";
import { clearCart } from "@/store/slices/cartSlice";
import { useAppDispatch } from "@/store/hooks";
import type { Address } from "@/types/user";
import type { CheckoutStep, PaymentMethodType, Order } from "@/types/checkout";

const STEP_ORDER: CheckoutStep[] = ["shipping", "billing", "delivery", "payment", "review"];

export function useCheckout() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { activeItems, totals, selectedShippingMethod, emptyCart } = useCart();

  const [currentStep, setCurrentStep] = useState<CheckoutStep>("shipping");
  const [shippingAddress, setShippingAddress] = useState<Address | null>(null);
  const [billingAddress, setBillingAddress] = useState<Address | null>(null);
  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>("credit_card");
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  const currentStepIndex = STEP_ORDER.indexOf(currentStep);

  const goToNextStep = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < STEP_ORDER.length) setCurrentStep(STEP_ORDER[nextIndex]);
  };

  const goToPreviousStep = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) setCurrentStep(STEP_ORDER[prevIndex]);
  };

  const goToStep = (step: CheckoutStep) => setCurrentStep(step);

  const placeOrderMutation = useMutation({
    mutationFn: () =>
      checkoutService.placeOrder({
        items: activeItems,
        shippingAddress: shippingAddress as Address,
        billingAddress: billingSameAsShipping ? (shippingAddress as Address) : (billingAddress as Address),
        shippingMethodId: selectedShippingMethod.id,
        paymentMethod,
        totals,
      }),
    onSuccess: (order) => {
      setPlacedOrder(order);
      emptyCart();
      dispatch(clearCart());
      toast.success("Order placed successfully!");
      router.push(`/checkout/confirmation?order=${order.orderNumber}`);
    },
    onError: () => toast.error("Something went wrong placing your order. Please try again."),
  });

  return {
    steps: STEP_ORDER,
    currentStep,
    currentStepIndex,
    goToNextStep,
    goToPreviousStep,
    goToStep,
    shippingAddress,
    setShippingAddress,
    billingAddress,
    setBillingAddress,
    billingSameAsShipping,
    setBillingSameAsShipping,
    paymentMethod,
    setPaymentMethod,
    placeOrder: placeOrderMutation.mutate,
    isPlacingOrder: placeOrderMutation.isPending,
    placedOrder,
  };
}
