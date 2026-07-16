import { useCallback } from "react";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToWishlist, removeFromWishlist, clearWishlist } from "@/store/slices/wishlistSlice";
import { addToCart } from "@/store/slices/cartSlice";
import { buildCartItem } from "@/utils/cart";
import type { Product } from "@/types";

export function useWishlist() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.wishlist.items);

  const isInWishlist = useCallback(
    (productId: string) => items.some((item) => item.productId === productId),
    [items]
  );

  const toggleWishlist = useCallback(
    (product: Product) => {
      if (isInWishlist(product.id)) {
        dispatch(removeFromWishlist(product.id));
        toast.success(`${product.name} removed from wishlist`);
      } else {
        dispatch(
          addToWishlist({
            id: product.id,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            imageUrl: product.images[0]?.url ?? "",
            price: product.price.amount,
            compareAtPrice: product.price.compareAtAmount,
            inStock: product.availability !== "out_of_stock",
            addedAt: new Date().toISOString(),
          })
        );
        toast.success(`${product.name} added to wishlist`);
      }
    },
    [dispatch, isInWishlist]
  );

  const removeItem = useCallback((productId: string) => dispatch(removeFromWishlist(productId)), [dispatch]);

  const moveToCart = useCallback(
    (product: Product) => {
      dispatch(addToCart(buildCartItem(product, 1)));
      dispatch(removeFromWishlist(product.id));
      toast.success(`${product.name} moved to cart`);
    },
    [dispatch]
  );

  const empty = useCallback(() => dispatch(clearWishlist()), [dispatch]);

  return {
    items,
    itemCount: items.length,
    isInWishlist,
    toggleWishlist,
    removeItem,
    moveToCart,
    clearWishlist: empty,
  };
}
