import categoriesJson from "./data/categories.json";
import brandsJson from "./data/brands.json";
import productsJson from "./data/products.json";
import reviewsJson from "./data/reviews.json";
import usersJson from "./data/users.json";
import testimonialsJson from "./data/testimonials.json";
import offersJson from "./data/offers.json";
import type { Category } from "@/types/category";
import type { Brand } from "@/types/brand";
import type { Product } from "@/types/product";
import type { Review } from "@/types/review";
import type { User } from "@/types/user";
import type { Testimonial, Offer } from "@/types/offer";

export const mockCategories = categoriesJson as Category[];
export const mockBrands = brandsJson as Brand[];
export const mockProducts = productsJson as Product[];
export const mockReviews = reviewsJson as Review[];
export const mockUsers = usersJson as User[];
export const mockTestimonials = testimonialsJson as Testimonial[];
export const mockOffers = offersJson as Offer[];

export function findProductBySlug(slug: string): Product | undefined {
  return mockProducts.find((p) => p.slug === slug);
}

export function findCategoryBySlug(slug: string): Category | undefined {
  return mockCategories.find((c) => c.slug === slug);
}

export function findBrandBySlug(slug: string): Brand | undefined {
  return mockBrands.find((b) => b.slug === slug);
}

export function getReviewsForProduct(productId: string): Review[] {
  return mockReviews.filter((r) => r.productId === productId);
}

export function getProductsByIds(ids: string[]): Product[] {
  return ids
    .map((id) => mockProducts.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
}
