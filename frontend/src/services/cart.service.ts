import { mockLatency } from "@/lib/sleep";
import type { AppliedCoupon, AppliedGiftCard } from "@/types";
import type { ShippingMethod } from "@/types/checkout";
import { FREE_SHIPPING_THRESHOLD, TAX_RATE } from "@/constants/site";

const VALID_COUPONS: Record<string, { description: string; percent: number }> = {
  WELCOME10: { description: "10% off your order", percent: 10 },
  SAVE20: { description: "20% off your order", percent: 20 },
  FREESHIP: { description: "Free shipping on this order", percent: 0 },
};

const VALID_GIFT_CARDS: Record<string, number> = {
  GIFT25: 25,
  GIFT50: 50,
  GIFT100: 100,
};

export const SHIPPING_METHODS: ShippingMethod[] = [
  { id: "standard", name: "Standard Shipping", description: "5-7 business days", price: 5.99, estimatedDays: "5-7 business days" },
  { id: "express", name: "Express Shipping", description: "2-3 business days", price: 14.99, estimatedDays: "2-3 business days" },
  { id: "overnight", name: "Overnight Shipping", description: "Next business day", price: 29.99, estimatedDays: "1 business day" },
];

export async function getShippingMethods(): Promise<ShippingMethod[]> {
  await mockLatency(150, 300);
  return SHIPPING_METHODS;
}

export async function applyCoupon(code: string, subtotal: number): Promise<AppliedCoupon> {
  await mockLatency(300, 600);
  const normalizedCode = code.toUpperCase();
  const coupon = VALID_COUPONS[normalizedCode];
  if (!coupon) {
    throw new Error("This coupon code is invalid or has expired.");
  }
  const discountAmount = Number(((coupon.percent / 100) * subtotal).toFixed(2));
  return { code: normalizedCode, description: coupon.description, discountAmount };
}

export async function applyGiftCard(code: string): Promise<AppliedGiftCard> {
  await mockLatency(300, 600);
  const balance = VALID_GIFT_CARDS[code.toUpperCase()];
  if (!balance) {
    throw new Error("This gift card code is invalid.");
  }
  return { code: code.toUpperCase(), balanceApplied: balance };
}

export function calculateTax(subtotal: number): number {
  return Number((subtotal * TAX_RATE).toFixed(2));
}

export function calculateShipping(subtotal: number, shippingPrice: number): number {
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : shippingPrice;
}
