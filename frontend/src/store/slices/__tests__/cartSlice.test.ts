import cartReducer, {
  addToCart,
  removeFromCart,
  updateCartItemQuantity,
  toggleSaveForLater,
  applyCouponToCart,
  removeCouponFromCart,
  clearCart,
  type CartState,
} from "@/store/slices/cartSlice";
import type { CartItem } from "@/types";

const initialState: CartState = {
  items: [],
  appliedCoupon: null,
  appliedGiftCard: null,
  shippingMethodId: null,
};

function makeItem(overrides: Partial<CartItem> = {}): CartItem {
  return {
    id: "item_1",
    productId: "prod_1",
    slug: "test-product",
    name: "Test Product",
    imageUrl: "https://example.com/image.jpg",
    unitPrice: 50,
    quantity: 1,
    selectedVariants: [],
    maxQuantity: 5,
    savedForLater: false,
    ...overrides,
  };
}

describe("cartSlice", () => {
  it("adds a new item to an empty cart", () => {
    const state = cartReducer(initialState, addToCart(makeItem()));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);
  });

  it("increments quantity when the same product/variant is added again", () => {
    let state = cartReducer(initialState, addToCart(makeItem({ quantity: 1 })));
    state = cartReducer(state, addToCart(makeItem({ quantity: 2 })));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(3);
  });

  it("clamps quantity at maxQuantity when merging duplicate items", () => {
    let state = cartReducer(initialState, addToCart(makeItem({ quantity: 4, maxQuantity: 5 })));
    state = cartReducer(state, addToCart(makeItem({ quantity: 4, maxQuantity: 5 })));
    expect(state.items[0].quantity).toBe(5);
  });

  it("treats different variants of the same product as separate line items", () => {
    let state = cartReducer(
      initialState,
      addToCart(makeItem({ id: "prod_1__Black", selectedVariants: [{ groupName: "Color", optionLabel: "Black" }] }))
    );
    state = cartReducer(
      state,
      addToCart(makeItem({ id: "prod_1__White", selectedVariants: [{ groupName: "Color", optionLabel: "White" }] }))
    );
    expect(state.items).toHaveLength(2);
  });

  it("removes an item by id", () => {
    let state = cartReducer(initialState, addToCart(makeItem()));
    state = cartReducer(state, removeFromCart("item_1"));
    expect(state.items).toHaveLength(0);
  });

  it("updates quantity within bounds", () => {
    let state = cartReducer(initialState, addToCart(makeItem({ maxQuantity: 5 })));
    state = cartReducer(state, updateCartItemQuantity({ id: "item_1", quantity: 3 }));
    expect(state.items[0].quantity).toBe(3);

    state = cartReducer(state, updateCartItemQuantity({ id: "item_1", quantity: 99 }));
    expect(state.items[0].quantity).toBe(5);

    state = cartReducer(state, updateCartItemQuantity({ id: "item_1", quantity: 0 }));
    expect(state.items[0].quantity).toBe(1);
  });

  it("toggles savedForLater without removing the item", () => {
    let state = cartReducer(initialState, addToCart(makeItem()));
    state = cartReducer(state, toggleSaveForLater("item_1"));
    expect(state.items[0].savedForLater).toBe(true);
    state = cartReducer(state, toggleSaveForLater("item_1"));
    expect(state.items[0].savedForLater).toBe(false);
  });

  it("applies and removes a coupon", () => {
    let state = cartReducer(
      initialState,
      applyCouponToCart({ code: "SAVE20", description: "20% off", discountAmount: 20 })
    );
    expect(state.appliedCoupon?.code).toBe("SAVE20");
    state = cartReducer(state, removeCouponFromCart());
    expect(state.appliedCoupon).toBeNull();
  });

  it("resets to initial state on clearCart", () => {
    let state = cartReducer(initialState, addToCart(makeItem()));
    state = cartReducer(state, clearCart());
    expect(state).toEqual(initialState);
  });
});
