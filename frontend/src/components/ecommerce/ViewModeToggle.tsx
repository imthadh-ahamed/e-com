import { LayoutGrid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ProductViewMode } from "@/types";

interface ViewModeToggleProps {
  value: ProductViewMode;
  onChange: (mode: ProductViewMode) => void;
}

export function ViewModeToggle({ value, onChange }: ViewModeToggleProps) {
  return (
    <div className="inline-flex items-center rounded-lg border border-input p-0.5">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className={cn("size-8", value === "grid" && "bg-accent")}
        onClick={() => onChange("grid")}
        aria-label="Grid view"
        aria-pressed={value === "grid"}
      >
        <LayoutGrid className="size-4" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className={cn("size-8", value === "list" && "bg-accent")}
        onClick={() => onChange("list")}
        aria-label="List view"
        aria-pressed={value === "list"}
      >
        <List className="size-4" />
      </Button>
    </div>
  );
}
