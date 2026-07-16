import { useCallback, useMemo } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  addToCart,
  removeFromCart,
  updateCartItemQuantity,
  toggleSaveForLater,
  applyCouponToCart,
  removeCouponFromCart,
  applyGiftCardToCart,
  removeGiftCardFromCart,
  setShippingMethod,
  clearCart,
} from "@/store/slices/cartSlice";
import { cartService } from "@/services";
import { buildCartItem, calculateCartTotals } from "@/utils/cart";
import { FREE_SHIPPING_THRESHOLD, TAX_RATE } from "@/constants/site";
import type { CartItemVariant, Product } from "@/types";

export function useCart() {
  const dispatch = useAppDispatch();
  const { items, appliedCoupon, appliedGiftCard, shippingMethodId } = useAppSelector(
    (state) => state.cart
  );

  const activeItems = useMemo(() => items.filter((i) => !i.savedForLater), [items]);
  const savedItems = useMemo(() => items.filter((i) => i.savedForLater), [items]);

  const shippingMethods = cartService.SHIPPING_METHODS;
  const selectedShippingMethod =
    shippingMethods.find((m) => m.id === shippingMethodId) ?? shippingMethods[0];

  const totals = useMemo(
    () =>
      calculateCartTotals(items, {
        discountAmount: appliedCoupon?.discountAmount ?? 0,
        giftCardAmount: appliedGiftCard?.balanceApplied ?? 0,
        shippingPrice: selectedShippingMethod.price,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        taxRate: TAX_RATE,
      }),
    [items, appliedCoupon, appliedGiftCard, selectedShippingMethod]
  );

  const itemCount = activeItems.reduce((sum, item) => sum + item.quantity, 0);

  const addItem = useCallback(
    (product: Product, quantity = 1, selectedVariants: CartItemVariant[] = []) => {
      dispatch(addToCart(buildCartItem(product, quantity, selectedVariants)));
      toast.success(`${product.name} added to cart`);
    },
    [dispatch]
  );

  const removeItem = useCallback((id: string) => dispatch(removeFromCart(id)), [dispatch]);
  const updateQuantity = useCallback(
    (id: string, quantity: number) => dispatch(updateCartItemQuantity({ id, quantity })),
    [dispatch]
  );
  const toggleSaved = useCallback((id: string) => dispatch(toggleSaveForLater(id)), [dispatch]);
  const selectShippingMethod = useCallback(
    (id: string) => dispatch(setShippingMethod(id)),
    [dispatch]
  );
  const emptyCart = useCallback(() => dispatch(clearCart()), [dispatch]);

  const couponMutation = useMutation({
    mutationFn: (code: string) => cartService.applyCoupon(code, totals.subtotal),
    onSuccess: (coupon) => {
      dispatch(applyCouponToCart(coupon));
      toast.success(`Coupon "${coupon.code}" applied`);
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const giftCardMutation = useMutation({
    mutationFn: (code: string) => cartService.applyGiftCard(code),
    onSuccess: (giftCard) => {
      dispatch(applyGiftCardToCart(giftCard));
      toast.success(`Gift card "${giftCard.code}" applied`);
    },
    onError: (error: Error) => toast.error(error.message),
  });

  return {
    items,
    activeItems,
    savedItems,
    itemCount,
    totals,
    appliedCoupon,
    appliedGiftCard,
    shippingMethods,
    selectedShippingMethod,
    addItem,
    removeItem,
    updateQuantity,
    toggleSaved,
    selectShippingMethod,
    emptyCart,
    applyCoupon: couponMutation.mutate,
    isApplyingCoupon: couponMutation.isPending,
    removeCoupon: () => dispatch(removeCouponFromCart()),
    applyGiftCard: giftCardMutation.mutate,
    isApplyingGiftCard: giftCardMutation.isPending,
    removeGiftCard: () => dispatch(removeGiftCardFromCart()),
  };
}
