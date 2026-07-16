import { formatCurrency } from "@/utils/format";
import { cn } from "@/lib/utils";

interface PriceTagProps {
  amount: number;
  compareAtAmount?: number;
  currency?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-2xl",
};

export function PriceTag({ amount, compareAtAmount, currency, size = "md", className }: PriceTagProps) {
  const hasDiscount = compareAtAmount != null && compareAtAmount > amount;

  return (
    <div className={cn("flex flex-wrap items-baseline gap-2", className)}>
      <span className={cn("font-semibold text-foreground", SIZE_CLASSES[size])}>
        {formatCurrency(amount, currency)}
      </span>
      {hasDiscount && (
        <span className="text-sm text-muted-foreground line-through">
          {formatCurrency(compareAtAmount, currency)}
        </span>
      )}
    </div>
  );
}
