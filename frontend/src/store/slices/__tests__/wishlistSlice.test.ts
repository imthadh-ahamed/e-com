import wishlistReducer, {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
  type WishlistState,
} from "@/store/slices/wishlistSlice";
import type { WishlistItem } from "@/types";

const initialState: WishlistState = { items: [] };

function makeItem(overrides: Partial<WishlistItem> = {}): WishlistItem {
  return {
    id: "prod_1",
    productId: "prod_1",
    slug: "test-product",
    name: "Test Product",
    imageUrl: "https://example.com/image.jpg",
    price: 50,
    inStock: true,
    addedAt: new Date().toISOString(),
    ...overrides,
  };
}

describe("wishlistSlice", () => {
  it("adds an item to the wishlist", () => {
    const state = wishlistReducer(initialState, addToWishlist(makeItem()));
    expect(state.items).toHaveLength(1);
  });

  it("does not add a duplicate product twice", () => {
    let state = wishlistReducer(initialState, addToWishlist(makeItem()));
    state = wishlistReducer(state, addToWishlist(makeItem()));
    expect(state.items).toHaveLength(1);
  });

  it("removes an item by productId", () => {
    let state = wishlistReducer(initialState, addToWishlist(makeItem()));
    state = wishlistReducer(state, removeFromWishlist("prod_1"));
    expect(state.items).toHaveLength(0);
  });

  it("clears all items", () => {
    let state = wishlistReducer(initialState, addToWishlist(makeItem()));
    state = wishlistReducer(state, addToWishlist(makeItem({ id: "prod_2", productId: "prod_2" })));
    state = wishlistReducer(state, clearWishlist());
    expect(state.items).toHaveLength(0);
  });
});
