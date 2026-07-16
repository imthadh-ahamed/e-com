export interface WishlistItem {
  id: string;
  productId: string;
  slug: string;
  name: string;
  imageUrl: string;
  price: number;
  compareAtPrice?: number;
  inStock: boolean;
  addedAt: string;
}
