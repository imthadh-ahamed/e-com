import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/utils/format";
import { cn } from "@/lib/utils";
import type { ShippingMethod } from "@/types/checkout";

interface DeliveryStepProps {
  methods: ShippingMethod[];
  selectedId: string;
  onSelect: (id: string) => void;
  onContinue: () => void;
}

export function DeliveryStep({ methods, selectedId, onSelect, onContinue }: DeliveryStepProps) {
  return (
    <div className="flex flex-col gap-4">
      {methods.map((method) => (
        <label
          key={method.id}
          className={cn(
            "flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3.5 transition-colors",
            method.id === selectedId ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
          )}
        >
          <span className="flex items-center gap-3">
            <input
              type="radio"
              name="delivery-method"
              className="accent-primary"
              checked={method.id === selectedId}
              onChange={() => onSelect(method.id)}
            />
            <span>
              <span className="block font-medium text-foreground">{method.name}</span>
              <span className="text-sm text-muted-foreground">{method.estimatedDays}</span>
            </span>
          </span>
          <span className="font-semibold text-foreground">{formatCurrency(method.price)}</span>
        </label>
      ))}
      <Button size="lg" className="mt-2 w-full sm:w-auto" onClick={onContinue}>
        Continue to Payment
      </Button>
    </div>
  );
}
