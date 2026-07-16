import { Progress } from "@/components/ui/progress";
import { RatingStars } from "@/components/atoms/RatingStars";
import type { RatingBreakdown } from "@/types";

export function ReviewsSummary({ rating }: { rating: RatingBreakdown }) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row">
      <div className="flex shrink-0 flex-col items-center justify-center gap-1 sm:w-40">
        <p className="text-4xl font-bold text-foreground">{rating.average.toFixed(1)}</p>
        <RatingStars rating={rating.average} size={16} />
        <p className="text-sm text-muted-foreground">{rating.totalCount.toLocaleString()} reviews</p>
      </div>
      <div className="flex flex-1 flex-col gap-2">
        {([5, 4, 3, 2, 1] as const).map((star) => {
          const count = rating.distribution[star] ?? 0;
          const percent = rating.totalCount ? (count / rating.totalCount) * 100 : 0;
          return (
            <div key={star} className="flex items-center gap-3 text-sm">
              <span className="w-10 shrink-0 text-muted-foreground">{star} star</span>
              <Progress value={percent} className="h-2 flex-1" />
              <span className="w-10 shrink-0 text-right text-muted-foreground">{count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
