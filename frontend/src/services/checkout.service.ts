import { mockLatency } from "@/lib/sleep";
import { SHIPPING_METHODS } from "@/services/cart.service";
import type { Address } from "@/types/user";
import type { CartItem } from "@/types/cart";
import type { Order, PaymentMethodType } from "@/types/checkout";

export interface PlaceOrderPayload {
  items: CartItem[];
  shippingAddress: Address;
  billingAddress: Address;
  shippingMethodId: string;
  paymentMethod: PaymentMethodType;
  totals: Order["totals"];
}

export async function placeOrder(payload: PlaceOrderPayload): Promise<Order> {
  await mockLatency(800, 1400);
  const shippingMethod = SHIPPING_METHODS.find((m) => m.id === payload.shippingMethodId) ?? SHIPPING_METHODS[0];
  const orderNumber = `HB${Date.now().toString().slice(-8)}`;
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 7);

  return {
    id: `order_${Date.now()}`,
    orderNumber,
    status: "processing",
    items: payload.items.map((item) => ({
      productId: item.productId,
      name: item.name,
      imageUrl: item.imageUrl,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
    })),
    shippingAddress: payload.shippingAddress,
    billingAddress: payload.billingAddress,
    shippingMethod,
    paymentMethod: payload.paymentMethod,
    totals: payload.totals,
    placedAt: new Date().toISOString(),
    estimatedDelivery: deliveryDate.toISOString(),
  };
}
