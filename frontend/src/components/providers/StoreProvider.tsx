"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/store";
import { hydrateCart } from "@/store/slices/cartSlice";
import { hydrateWishlist } from "@/store/slices/wishlistSlice";
import { loadPersistedCart, loadPersistedWishlist } from "@/store/middleware/persist";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [store] = useState(() => makeStore());

  useEffect(() => {
    const persistedCart = loadPersistedCart();
    const persistedWishlist = loadPersistedWishlist();
    if (persistedCart) {
      store.dispatch(hydrateCart(persistedCart));
    }
    if (persistedWishlist) {
      store.dispatch(hydrateWishlist(persistedWishlist));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
