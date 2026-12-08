export type VariantForSummary = {
  price: number;
  stock: number;
};

export type PriceSummary = {
  minPrice: number;
  maxPrice: number;
  inStock: boolean;
};

export function summarizeVariants(variants: VariantForSummary[]): PriceSummary | null {
  if (variants.length === 0) {
    return null;
  }

  const prices = variants.map((variant) => variant.price);

  return {
    minPrice: Math.min(...prices),
    maxPrice: Math.max(...prices),
    inStock: variants.some((variant) => variant.stock > 0),
  };
}