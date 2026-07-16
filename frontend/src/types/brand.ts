export interface Brand {
  id: string;
  name: string;
  slug: string;
  logoUrl: string;
  description?: string;
  productCount: number;
  isFeatured: boolean;
}
