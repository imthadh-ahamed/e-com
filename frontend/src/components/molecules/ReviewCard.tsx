import Image from "next/image";
import { BadgeCheck, ThumbsUp } from "lucide-react";
import { RatingStars } from "@/components/atoms/RatingStars";
import { formatDate } from "@/utils/format";
import type { Review } from "@/types";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex flex-col gap-3 border-b border-border py-6 last:border-0">
      <div className="flex items-center gap-3">
        <div className="relative size-10 shrink-0 overflow-hidden rounded-full bg-muted">
          {review.userAvatarUrl && (
            <Image src={review.userAvatarUrl} alt={review.userName} fill sizes="40px" className="object-cover" />
          )}
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-medium text-foreground">{review.userName}</p>
            {review.isVerifiedPurchase && (
              <span className="flex items-center gap-1 text-xs text-success">
                <BadgeCheck className="size-3.5" /> Verified
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground">{formatDate(review.createdAt)}</p>
        </div>
      </div>
      <RatingStars rating={review.rating} size={14} />
      <div>
        <h4 className="mb-1 text-sm font-semibold text-foreground">{review.title}</h4>
        <p className="text-sm leading-relaxed text-muted-foreground">{review.comment}</p>
      </div>
      <button
        type="button"
        className="flex w-fit items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <ThumbsUp className="size-3.5" /> Helpful ({review.helpfulCount})
      </button>
    </article>
  );
}
