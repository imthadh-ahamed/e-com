import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { Address } from "@/types/user";
import type { PaymentMethodType, ShippingMethod } from "@/types/checkout";

const PAYMENT_LABELS: Record<PaymentMethodType, string> = {
  credit_card: "Credit / Debit Card",
  paypal: "PayPal",
  apple_pay: "Apple Pay",
  cash_on_delivery: "Cash on Delivery",
};

interface ReviewStepProps {
  shippingAddress: Address;
  billingAddress: Address;
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethodType;
  onPlaceOrder: () => void;
  isPlacingOrder: boolean;
}

function AddressBlock({ title, address }: { title: string; address: Address }) {
  return (
    <div>
      <p className="mb-1 text-sm font-medium text-foreground">{title}</p>
      <p className="text-sm text-muted-foreground">
        {address.fullName} &middot; {address.phone}
        <br />
        {address.line1}
        {address.line2 ? `, ${address.line2}` : ""}, {address.city}, {address.state}{" "}
        {address.postalCode}, {address.country}
      </p>
    </div>
  );
}

export function ReviewStep({
  shippingAddress,
  billingAddress,
  shippingMethod,
  paymentMethod,
  onPlaceOrder,
  isPlacingOrder,
}: ReviewStepProps) {
  return (
    <div className="flex flex-col gap-6">
      <AddressBlock title="Shipping Address" address={shippingAddress} />
      <Separator />
      <AddressBlock title="Billing Address" address={billingAddress} />
      <Separator />
      <div>
        <p className="mb-1 text-sm font-medium text-foreground">Delivery Method</p>
        <p className="text-sm text-muted-foreground">
          {shippingMethod.name} &middot; {shippingMethod.estimatedDays}
        </p>
      </div>
      <Separator />
      <div>
        <p className="mb-1 text-sm font-medium text-foreground">Payment Method</p>
        <p className="text-sm text-muted-foreground">{PAYMENT_LABELS[paymentMethod]}</p>
      </div>
      <Button size="lg" className="mt-2 w-full sm:w-auto" onClick={onPlaceOrder} disabled={isPlacingOrder}>
        {isPlacingOrder ? "Placing Order..." : "Place Order"}
      </Button>
    </div>
  );
}
