export interface Category {
  id: string;
  name: string;
  slug: string;
  imageUrl: string;
  description?: string;
  parentId: string | null;
  productCount: number;
  isFeatured: boolean;
}
