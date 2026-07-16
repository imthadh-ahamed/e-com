import { Star, StarHalf } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingStarsProps {
  rating: number;
  size?: number;
  showValue?: boolean;
  reviewCount?: number;
  className?: string;
}

export function RatingStars({
  rating,
  size = 16,
  showValue = false,
  reviewCount,
  className,
}: RatingStarsProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center text-warning" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => {
          if (index < fullStars) {
            return <Star key={index} size={size} fill="currentColor" strokeWidth={0} />;
          }
          if (index === fullStars && hasHalfStar) {
            return <StarHalf key={index} size={size} fill="currentColor" strokeWidth={0} />;
          }
          return <Star key={index} size={size} className="text-muted-foreground/30" />;
        })}
      </div>
      <span className="sr-only">{rating.toFixed(1)} out of 5 stars</span>
      {showValue && (
        <span className="text-sm font-medium text-foreground">{rating.toFixed(1)}</span>
      )}
      {typeof reviewCount === "number" && (
        <span className="text-sm text-muted-foreground">({reviewCount.toLocaleString()})</span>
      )}
    </div>
  );
}
