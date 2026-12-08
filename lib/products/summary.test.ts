import { describe, expect, it } from "vitest";
import { summarizeVariants } from "./summary";

describe("summarizeVariants", () => {
  it("returns null when there are no variants", () => {
    expect(summarizeVariants([])).toBe(null);
  });

  it("finds the lowest and highest price", () => {
    const result = summarizeVariants([
      { price: 450_000, stock: 40 },
      { price: 890_000, stock: 0 },
    ]);

    expect(result).toEqual({
      minPrice: 450_000,
      maxPrice: 890_000,
      inStock: true,
    });
  });

  it("is out of stock when every variant has zero stock", () => {
    const result = summarizeVariants([
      { price: 100_000, stock: 0 },
      { price: 200_000, stock: 0 },
    ]);

    expect(result?.inStock).toBe(false);
  });
});