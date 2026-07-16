import type { CartItem, CartItemVariant, CartTotals, Product } from "@/types";

export function buildCartItem(
  product: Product,
  quantity: number,
  selectedVariants: CartItemVariant[] = []
): CartItem {
  const variantKey = selectedVariants.map((v) => v.optionLabel).join("-");
  return {
    id: variantKey ? `${product.id}__${variantKey}` : product.id,
    productId: product.id,
    slug: product.slug,
    name: product.name,
    imageUrl: product.images[0]?.url ?? "",
    unitPrice: product.price.amount,
    compareAtPrice: product.price.compareAtAmount,
    quantity,
    selectedVariants,
    maxQuantity: Math.max(1, Math.min(product.stockCount, 10)),
    savedForLater: false,
  };
}

export function calculateCartTotals(
  items: CartItem[],
  options: {
    discountAmount?: number;
    giftCardAmount?: number;
    shippingPrice?: number;
    freeShippingThreshold?: number;
    taxRate?: number;
  } = {}
): CartTotals {
  const {
    discountAmount = 0,
    giftCardAmount = 0,
    shippingPrice = 0,
    freeShippingThreshold = 75,
    taxRate = 0.08,
  } = options;

  const activeItems = items.filter((item) => !item.savedForLater);
  const subtotal = activeItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= freeShippingThreshold ? 0 : shippingPrice;
  const discount = Math.min(discountAmount + giftCardAmount, subtotal);
  const taxableAmount = Math.max(subtotal - discount, 0);
  const tax = Number((taxableAmount * taxRate).toFixed(2));
  const total = Number((taxableAmount + tax + shipping).toFixed(2));

  return {
    subtotal: Number(subtotal.toFixed(2)),
    discount: Number(discount.toFixed(2)),
    tax,
    shipping,
    total,
  };
}
