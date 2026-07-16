import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { AppliedCoupon, AppliedGiftCard, CartItem } from "@/types";

export interface CartState {
  items: CartItem[];
  appliedCoupon: AppliedCoupon | null;
  appliedGiftCard: AppliedGiftCard | null;
  shippingMethodId: string | null;
}

const initialState: CartState = {
  items: [],
  appliedCoupon: null,
  appliedGiftCard: null,
  shippingMethodId: null,
};

function findItemIndex(items: CartItem[], id: string) {
  return items.findIndex((item) => item.id === id);
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    hydrateCart(_state, action: PayloadAction<CartState>) {
      return action.payload;
    },
    addToCart(state, action: PayloadAction<CartItem>) {
      const existingIndex = state.items.findIndex(
        (item) =>
          item.productId === action.payload.productId &&
          JSON.stringify(item.selectedVariants) === JSON.stringify(action.payload.selectedVariants)
      );
      if (existingIndex >= 0) {
        state.items[existingIndex].quantity = Math.min(
          state.items[existingIndex].quantity + action.payload.quantity,
          state.items[existingIndex].maxQuantity
        );
      } else {
        state.items.push(action.payload);
      }
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    updateCartItemQuantity(state, action: PayloadAction<{ id: string; quantity: number }>) {
      const index = findItemIndex(state.items, action.payload.id);
      if (index >= 0) {
        state.items[index].quantity = Math.max(
          1,
          Math.min(action.payload.quantity, state.items[index].maxQuantity)
        );
      }
    },
    toggleSaveForLater(state, action: PayloadAction<string>) {
      const index = findItemIndex(state.items, action.payload);
      if (index >= 0) {
        state.items[index].savedForLater = !state.items[index].savedForLater;
      }
    },
    applyCouponToCart(state, action: PayloadAction<AppliedCoupon>) {
      state.appliedCoupon = action.payload;
    },
    removeCouponFromCart(state) {
      state.appliedCoupon = null;
    },
    applyGiftCardToCart(state, action: PayloadAction<AppliedGiftCard>) {
      state.appliedGiftCard = action.payload;
    },
    removeGiftCardFromCart(state) {
      state.appliedGiftCard = null;
    },
    setShippingMethod(state, action: PayloadAction<string>) {
      state.shippingMethodId = action.payload;
    },
    clearCart() {
      return initialState;
    },
  },
});

export const {
  hydrateCart,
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
} = cartSlice.actions;
export default cartSlice.reducer;
