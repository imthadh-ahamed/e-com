export interface CartItemVariant {
  groupName: string;
  optionLabel: string;
}

export interface CartItem {
  id: string;
  productId: string;
  slug: string;
  name: string;
  imageUrl: string;
  unitPrice: number;
  compareAtPrice?: number;
  quantity: number;
  selectedVariants: CartItemVariant[];
  maxQuantity: number;
  savedForLater: boolean;
}

export interface CartTotals {
  subtotal: number;
  discount: number;
  tax: number;
  shipping: number;
  total: number;
}

export interface AppliedCoupon {
  code: string;
  description: string;
  discountAmount: number;
}

export interface AppliedGiftCard {
  code: string;
  balanceApplied: number;
}
