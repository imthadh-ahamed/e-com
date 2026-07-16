import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/utils/format";
import type { CartItem, CartTotals } from "@/types";

export function OrderSummarySidebar({ items, totals }: { items: CartItem[]; totals: CartTotals }) {
  return (
    <div className="flex h-fit flex-col gap-4 rounded-2xl border border-border bg-card p-6">
      <h2 className="text-lg font-semibold text-foreground">Order Summary</h2>
      <ul className="flex max-h-72 flex-col gap-3 overflow-y-auto">
        {items.map((item) => (
          <li key={item.id} className="flex gap-3">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-muted">
              <Image src={item.imageUrl} alt={item.name} fill sizes="56px" className="object-cover" />
              <span className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-foreground text-[10px] font-medium text-background">
                {item.quantity}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-center">
              <p className="line-clamp-1 text-sm font-medium text-foreground">{item.name}</p>
              <p className="text-xs text-muted-foreground">{formatCurrency(item.unitPrice)}</p>
            </div>
            <p className="text-sm font-medium text-foreground">
              {formatCurrency(item.unitPrice * item.quantity)}
            </p>
          </li>
        ))}
      </ul>
      <Separator />
      <div className="flex flex-col gap-2 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>Subtotal</span>
          <span>{formatCurrency(totals.subtotal)}</span>
        </div>
        {totals.discount > 0 && (
          <div className="flex justify-between text-success">
            <span>Discount</span>
            <span>-{formatCurrency(totals.discount)}</span>
          </div>
        )}
        <div className="flex justify-between text-muted-foreground">
          <span>Shipping</span>
          <span>{totals.shipping === 0 ? "Free" : formatCurrency(totals.shipping)}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Tax</span>
          <span>{formatCurrency(totals.tax)}</span>
        </div>
        <Separator className="my-1" />
        <div className="flex justify-between text-base font-semibold text-foreground">
          <span>Total</span>
          <span>{formatCurrency(totals.total)}</span>
        </div>
      </div>
    </div>
  );
}
