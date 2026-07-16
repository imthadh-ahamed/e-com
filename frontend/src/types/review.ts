export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatarUrl?: string;
  rating: number;
  title: string;
  comment: string;
  isVerifiedPurchase: boolean;
  helpfulCount: number;
  createdAt: string;
  images?: string[];
}

export interface RatingBreakdown {
  average: number;
  totalCount: number;
  distribution: Record<1 | 2 | 3 | 4 | 5, number>;
}
