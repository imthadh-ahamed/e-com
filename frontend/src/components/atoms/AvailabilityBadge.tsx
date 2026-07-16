import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ProductAvailability } from "@/types";

const LABELS: Record<ProductAvailability, string> = {
  in_stock: "In Stock",
  low_stock: "Low Stock",
  out_of_stock: "Out of Stock",
  preorder: "Pre-order",
};

const CLASSES: Record<ProductAvailability, string> = {
  in_stock: "bg-success/10 text-success border-success/20",
  low_stock: "bg-warning/10 text-warning border-warning/20",
  out_of_stock: "bg-destructive/10 text-destructive border-destructive/20",
  preorder: "bg-info/10 text-info border-info/20",
};

export function AvailabilityBadge({ availability }: { availability: ProductAvailability }) {
  return (
    <Badge variant="outline" className={cn("font-medium", CLASSES[availability])}>
      {LABELS[availability]}
    </Badge>
  );
}
