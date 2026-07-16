jest.mock("@/lib/sleep", () => ({
  mockLatency: jest.fn().mockResolvedValue(undefined),
  sleep: jest.fn().mockResolvedValue(undefined),
}));

import { applyCoupon, applyGiftCard, calculateTax, calculateShipping, SHIPPING_METHODS } from "@/services/cart.service";

describe("cart.service", () => {
  describe("applyCoupon", () => {
    it("applies a valid percentage coupon", async () => {
      const result = await applyCoupon("SAVE20", 100);
      expect(result.code).toBe("SAVE20");
      expect(result.discountAmount).toBe(20);
    });

    it("is case-insensitive", async () => {
      const result = await applyCoupon("save20", 100);
      expect(result.code).toBe("SAVE20");
    });

    it("rejects an invalid coupon code", async () => {
      await expect(applyCoupon("NOTREAL", 100)).rejects.toThrow(/invalid/i);
    });
  });

  describe("applyGiftCard", () => {
    it("applies a valid gift card", async () => {
      const result = await applyGiftCard("GIFT50");
      expect(result.balanceApplied).toBe(50);
    });

    it("rejects an invalid gift card code", async () => {
      await expect(applyGiftCard("FAKECODE")).rejects.toThrow(/invalid/i);
    });
  });

  describe("calculateTax", () => {
    it("computes tax at the default rate", () => {
      expect(calculateTax(100)).toBeCloseTo(8, 5);
    });
  });

  describe("calculateShipping", () => {
    it("is free above the threshold", () => {
      expect(calculateShipping(100, 5.99)).toBe(0);
    });

    it("charges the shipping price below the threshold", () => {
      expect(calculateShipping(50, 5.99)).toBe(5.99);
    });
  });

  it("exposes at least one shipping method", () => {
    expect(SHIPPING_METHODS.length).toBeGreaterThan(0);
  });
});
