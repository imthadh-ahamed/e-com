export interface SearchSuggestion {
  id: string;
  type: "product" | "category" | "brand" | "keyword";
  label: string;
  slug: string;
  imageUrl?: string;
}
