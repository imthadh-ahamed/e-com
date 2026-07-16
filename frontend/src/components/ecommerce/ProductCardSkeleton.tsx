import { Skeleton } from "@/components/ui/skeleton";
import type { ProductViewMode } from "@/types";

export function ProductCardSkeleton({ viewMode = "grid" }: { viewMode?: ProductViewMode }) {
  if (viewMode === "list") {
    return (
      <div className="flex gap-4 rounded-xl border border-border p-4 sm:gap-6">
        <Skeleton className="aspect-square w-32 shrink-0 rounded-lg sm:w-44" />
        <div className="flex flex-1 flex-col gap-2 py-1">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="mt-auto h-8 w-32" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border p-3.5">
      <Skeleton className="aspect-square w-full rounded-lg" />
      <Skeleton className="h-3 w-16" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-20" />
      <Skeleton className="mt-1 h-8 w-full" />
    </div>
  );
}
