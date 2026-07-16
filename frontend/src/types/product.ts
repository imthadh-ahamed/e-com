import { RatingBreakdown } from "./review";

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
}

export interface ProductVariantOption {
  id: string;
  label: string;
  value: string;
  hexColor?: string;
  inStock: boolean;
}

export interface ProductVariantGroup {
  id: string;
  name: "color" | "size" | string;
  label: string;
  options: ProductVariantOption[];
}

export interface ProductSpecification {
  group: string;
  items: { label: string; value: string }[];
}

export type ProductAvailability = "in_stock" | "low_stock" | "out_of_stock" | "preorder";

export interface ProductPrice {
  currency: string;
  amount: number;
  compareAtAmount?: number;
  discountPercent?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brandId: string;
  brandName: string;
  brandSlug: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  shortDescription: string;
  description: string;
  images: ProductImage[];
  price: ProductPrice;
  rating: RatingBreakdown;
  availability: ProductAvailability;
  stockCount: number;
  sku: string;
  tags: string[];
  variants: ProductVariantGroup[];
  specifications: ProductSpecification[];
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isTrending: boolean;
  isFlashDeal: boolean;
  flashDealEndsAt?: string;
  relatedProductIds: string[];
  frequentlyBoughtWithIds: string[];
  createdAt: string;
}

export interface ProductFilters {
  categoryIds?: string[];
  brandIds?: string[];
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  availability?: ProductAvailability[];
  search?: string;
  tags?: string[];
}

export type ProductSortKey =
  | "relevance"
  | "price_asc"
  | "price_desc"
  | "newest"
  | "rating"
  | "best_selling";

export type ProductViewMode = "grid" | "list";
