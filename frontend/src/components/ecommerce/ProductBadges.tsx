import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

export function ProductBadges({ product, className }: { product: Product; className?: string }) {
  const badges: { label: string; className: string }[] = [];

  if (product.price.discountPercent) {
    badges.push({
      label: `-${product.price.discountPercent}%`,
      className: "bg-destructive text-destructive-foreground",
    });
  }
  if (product.isNewArrival) {
    badges.push({ label: "New", className: "bg-info text-info-foreground" });
  }
  if (product.isBestSeller) {
    badges.push({ label: "Best Seller", className: "bg-warning text-warning-foreground" });
  }
  if (product.isFlashDeal) {
    badges.push({ label: "Flash Deal", className: "bg-primary text-primary-foreground" });
  }

  if (!badges.length) return null;

  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {badges.map((badge) => (
        <Badge key={badge.label} className={cn("border-0 shadow-sm", badge.className)}>
          {badge.label}
        </Badge>
      ))}
    </div>
  );
}
