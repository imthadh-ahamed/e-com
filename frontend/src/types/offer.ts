export interface Offer {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  discountPercent: number;
  code?: string;
  categoryId?: string;
  endsAt: string;
}

export interface Coupon {
  code: string;
  description: string;
  discountType: "percent" | "fixed";
  discountValue: number;
  minSubtotal?: number;
}

export interface GiftCard {
  code: string;
  balance: number;
}

export interface Testimonial {
  id: string;
  customerName: string;
  customerAvatarUrl: string;
  rating: number;
  comment: string;
  location: string;
}
