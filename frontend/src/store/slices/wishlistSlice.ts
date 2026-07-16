import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { WishlistItem } from "@/types";

export interface WishlistState {
  items: WishlistItem[];
}

const initialState: WishlistState = {
  items: [],
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    hydrateWishlist(_state, action: PayloadAction<WishlistState>) {
      return action.payload;
    },
    addToWishlist(state, action: PayloadAction<WishlistItem>) {
      const exists = state.items.some((item) => item.productId === action.payload.productId);
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    removeFromWishlist(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.productId !== action.payload);
    },
    clearWishlist(state) {
      state.items = [];
    },
  },
});

export const { hydrateWishlist, addToWishlist, removeFromWishlist, clearWishlist } =
  wishlistSlice.actions;
export default wishlistSlice.reducer;
