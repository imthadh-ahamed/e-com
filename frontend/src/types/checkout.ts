import { Address } from "./user";

export type CheckoutStep = "shipping" | "billing" | "delivery" | "payment" | "review";

export interface ShippingMethod {
  id: string;
  name: string;
  description: string;
  price: number;
  estimatedDays: string;
}

export type PaymentMethodType = "credit_card" | "paypal" | "apple_pay" | "cash_on_delivery";

export interface PaymentMethod {
  id: PaymentMethodType;
  label: string;
  description: string;
}

export interface CardDetails {
  cardholderName: string;
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  cvc: string;
}

export interface CheckoutState {
  shippingAddress: Address | null;
  billingAddress: Address | null;
  billingSameAsShipping: boolean;
  shippingMethodId: string | null;
  paymentMethod: PaymentMethodType | null;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  items: {
    productId: string;
    name: string;
    imageUrl: string;
    quantity: number;
    unitPrice: number;
  }[];
  shippingAddress: Address;
  billingAddress: Address;
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethodType;
  totals: {
    subtotal: number;
    discount: number;
    tax: number;
    shipping: number;
    total: number;
  };
  placedAt: string;
  estimatedDelivery: string;
}
