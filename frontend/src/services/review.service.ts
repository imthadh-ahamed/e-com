import { mockLatency } from "@/lib/sleep";
import { getReviewsForProduct } from "@/mock";
import type { Review } from "@/types";

export async function getProductReviews(productId: string): Promise<Review[]> {
  await mockLatency(150, 400);
  return [...getReviewsForProduct(productId)].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}
