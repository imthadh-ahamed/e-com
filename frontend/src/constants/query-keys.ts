export const QUERY_KEYS = {
  products: {
    all: ["products"] as const,
    list: (filters?: unknown) => ["products", "list", filters] as const,
    detail: (slug: string) => ["products", "detail", slug] as const,
    related: (id: string) => ["products", "related", id] as const,
  },
  categories: {
    all: ["categories"] as const,
    detail: (slug: string) => ["categories", "detail", slug] as const,
  },
  brands: {
    all: ["brands"] as const,
    detail: (slug: string) => ["brands", "detail", slug] as const,
  },
  search: {
    query: (term: string) => ["search", term] as const,
    suggestions: (term: string) => ["search", "suggestions", term] as const,
  },
  cart: {
    root: ["cart"] as const,
  },
  wishlist: {
    root: ["wishlist"] as const,
  },
  reviews: {
    byProduct: (productId: string) => ["reviews", productId] as const,
  },
  auth: {
    session: ["auth", "session"] as const,
  },
} as const;
