import type { Middleware } from "@reduxjs/toolkit";
import type { CartState } from "@/store/slices/cartSlice";
import type { WishlistState } from "@/store/slices/wishlistSlice";

const CART_KEY = "hb_cart_state";
const WISHLIST_KEY = "hb_wishlist_state";

const CART_ACTION_PREFIX = "cart/";
const WISHLIST_ACTION_PREFIX = "wishlist/";

interface PersistableState {
  cart: CartState;
  wishlist: WishlistState;
}

export const persistMiddleware: Middleware<object, PersistableState> = (store) => (next) => (action) => {
  const result = next(action);
  if (typeof window === "undefined") return result;

  const type = (action as { type?: string }).type ?? "";
  const state = store.getState();

  if (type.startsWith(CART_ACTION_PREFIX)) {
    window.localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
  }
  if (type.startsWith(WISHLIST_ACTION_PREFIX)) {
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(state.wishlist));
  }

  return result;
};

export function loadPersistedCart() {
  if (typeof window === "undefined") return undefined;
  const raw = window.localStorage.getItem(CART_KEY);
  return raw ? JSON.parse(raw) : undefined;
}

export function loadPersistedWishlist() {
  if (typeof window === "undefined") return undefined;
  const raw = window.localStorage.getItem(WISHLIST_KEY);
  return raw ? JSON.parse(raw) : undefined;
}
