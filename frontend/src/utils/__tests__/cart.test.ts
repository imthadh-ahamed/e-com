import { buildCartItem, calculateCartTotals } from "@/utils/cart";
import type { CartItem, Product } from "@/types";

function makeProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: "prod_1",
    slug: "test-product",
    name: "Test Product",
    brandId: "brand_1",
    brandName: "Test Brand",
    brandSlug: "test-brand",
    categoryId: "cat_1",
    categoryName: "Test Category",
    categorySlug: "test-category",
    shortDescription: "A great product",
    description: "A great product description",
    images: [{ id: "img_1", url: "https://example.com/image.jpg", alt: "Test" }],
    price: { currency: "USD", amount: 50 },
    rating: { average: 4.5, totalCount: 10, distribution: { 1: 0, 2: 0, 3: 1, 4: 3, 5: 6 } },
    availability: "in_stock",
    stockCount: 20,
    sku: "SKU123",
    tags: [],
    variants: [],
    specifications: [],
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    isTrending: false,
    isFlashDeal: false,
    relatedProductIds: [],
    frequentlyBoughtWithIds: [],
    createdAt: new Date().toISOString(),
    ...overrides,
  };
}

function makeCartItem(overrides: Partial<CartItem> = {}): CartItem {
  return {
    id: "item_1",
    productId: "prod_1",
    slug: "test-product",
    name: "Test Product",
    imageUrl: "https://example.com/image.jpg",
    unitPrice: 50,
    quantity: 1,
    selectedVariants: [],
    maxQuantity: 10,
    savedForLater: false,
    ...overrides,
  };
}

describe("buildCartItem", () => {
  it("builds a cart item from a product with default quantity", () => {
    const product = makeProduct();
    const item = buildCartItem(product, 2);

    expect(item.productId).toBe(product.id);
    expect(item.quantity).toBe(2);
    expect(item.unitPrice).toBe(product.price.amount);
    expect(item.id).toBe(product.id);
  });

  it("caps maxQuantity at 10 even when stock is higher", () => {
    const product = makeProduct({ stockCount: 500 });
    const item = buildCartItem(product, 1);
    expect(item.maxQuantity).toBe(10);
  });

  it("respects low stock counts for maxQuantity", () => {
    const product = makeProduct({ stockCount: 3 });
    const item = buildCartItem(product, 1);
    expect(item.maxQuantity).toBe(3);
  });

  it("generates a composite id when variants are selected", () => {
    const product = makeProduct();
    const item = buildCartItem(product, 1, [{ groupName: "Color", optionLabel: "Black" }]);
    expect(item.id).toBe(`${product.id}__Black`);
    expect(item.selectedVariants).toEqual([{ groupName: "Color", optionLabel: "Black" }]);
  });
});

describe("calculateCartTotals", () => {
  it("computes subtotal, tax, and total for a simple cart", () => {
    const items = [makeCartItem({ unitPrice: 50, quantity: 2 })];
    const totals = calculateCartTotals(items, {
      shippingPrice: 5.99,
      freeShippingThreshold: 75,
      taxRate: 0.08,
    });

    expect(totals.subtotal).toBe(100);
    expect(totals.shipping).toBe(0); // over free shipping threshold
    expect(totals.tax).toBe(8);
    expect(totals.total).toBe(108);
  });

  it("charges shipping when subtotal is below the free shipping threshold", () => {
    const items = [makeCartItem({ unitPrice: 20, quantity: 1 })];
    const totals = calculateCartTotals(items, {
      shippingPrice: 5.99,
      freeShippingThreshold: 75,
      taxRate: 0.08,
    });

    expect(totals.shipping).toBe(5.99);
  });

  it("excludes items saved for later from totals", () => {
    const items = [
      makeCartItem({ unitPrice: 50, quantity: 1, savedForLater: false }),
      makeCartItem({ id: "item_2", unitPrice: 999, quantity: 1, savedForLater: true }),
    ];
    const totals = calculateCartTotals(items);
    expect(totals.subtotal).toBe(50);
  });

  it("applies discount and gift card amount before calculating tax", () => {
    const items = [makeCartItem({ unitPrice: 100, quantity: 1 })];
    const totals = calculateCartTotals(items, {
      discountAmount: 20,
      giftCardAmount: 10,
      taxRate: 0.1,
      freeShippingThreshold: 0,
    });

    expect(totals.discount).toBe(30);
    // taxable amount = 100 - 30 = 70, tax = 7
    expect(totals.tax).toBe(7);
  });

  it("never lets discount exceed the subtotal", () => {
    const items = [makeCartItem({ unitPrice: 20, quantity: 1 })];
    const totals = calculateCartTotals(items, { discountAmount: 50, freeShippingThreshold: 0 });
    expect(totals.discount).toBe(20);
    expect(totals.tax).toBe(0);
  });
});
