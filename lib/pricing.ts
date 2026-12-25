import type { BagSize, Product } from "./products";

/**
 * PRICE AND STOCK SETTINGS – GUPTA PASHU AAHAR
 *
 * This is the ONE file to edit when a product price or availability changes.
 * Full instructions: PRICING-GUIDE.md
 *
 * Rules:
 *  - pricePerKg: retail price for 1 KG in INR. Keep `null` until the shop owner
 *    confirms the price. `null` shows "Price on Request" (कीमत मांगने पर).
 *  - bagPrices (optional): fixed price for ONE full bag, in INR per bag.
 *    Example: bagPrices: { 25: 900 } means one 25 KG bag costs ₹900.
 *    A bag size that is not listed here is calculated as pricePerKg × bag size.
 *  - availability: "AVAILABLE" (can be added to the retail cart) or
 *    "OUT_OF_STOCK" (cannot be added to the cart; WhatsApp wholesale inquiry stays open).
 *
 * Never guess a price or stock. Only the shop owner can confirm them.
 */
export type AvailabilityStatus = "AVAILABLE" | "OUT_OF_STOCK";

export type ProductPricing = {
  pricePerKg: number | null;
  bagPrices?: Partial<Record<BagSize, number>>;
  availability: AvailabilityStatus;
};

/**
 * Per-product price and availability.
 * Keys are the product ids from lib/products.ts (same as the URL slug).
 *
 * NOTE: All 8 products have `pricePerKg: null` because the shop owner has not
 * confirmed any price yet. Availability is "AVAILABLE" for all 8 because the
 * website already takes orders for them (the sample notice asks the customer
 * to confirm availability with the shop). Change a product to "OUT_OF_STOCK"
 * as soon as the shop says it is not in stock. No stock count is shown.
 */
export const PRODUCT_PRICING: Record<string, ProductPricing> = {
  "wheat-bran": { pricePerKg: null, availability: "AVAILABLE" },
  "chana-bran": { pricePerKg: null, availability: "AVAILABLE" },
  "rice-bran": { pricePerKg: null, availability: "AVAILABLE" },
  "mustard-cake": { pricePerKg: null, availability: "AVAILABLE" },
  "cottonseed-cake": { pricePerKg: null, availability: "AVAILABLE" },
  maize: { pricePerKg: null, availability: "AVAILABLE" },
  "cattle-feed": { pricePerKg: null, availability: "AVAILABLE" },
  "mineral-mixture": { pricePerKg: null, availability: "AVAILABLE" },
};

/**
 * Safe fallback for a product that has no entry above:
 * no price and blocked from the cart, so nothing is sold by mistake.
 */
const FALLBACK_PRICING: ProductPricing = {
  pricePerKg: null,
  availability: "OUT_OF_STOCK",
};

export function getPricingFor(productId: string): ProductPricing {
  return PRODUCT_PRICING[productId] ?? FALLBACK_PRICING;
}

/** Round a rupee amount to 2 decimals. */
export function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

/** True when the product must not be added to the retail cart. */
export function isOutOfStock(product: Pick<Product, "availability">): boolean {
  return product.availability === "OUT_OF_STOCK";
}

export type BagPrice = {
  size: BagSize;
  /** Price for ONE bag in INR, or null when it is not confirmed. */
  price: number | null;
  /** True when `bagPrices` in this file sets a fixed bag price. */
  isFixed: boolean;
};

/**
 * Price of ONE bag.
 *  - Fixed price from `bagPrices` (if configured), else
 *  - pricePerKg × bag size (25 or 50).
 * Returns `price: null` when neither is available.
 */
export function getBagPrice(
  product: Pick<Product, "pricePerKg" | "bagPrices">,
  size: BagSize
): BagPrice {
  const fixed = product.bagPrices?.[size];
  if (typeof fixed === "number" && Number.isFinite(fixed) && fixed > 0) {
    return { size, price: roundMoney(fixed), isFixed: true };
  }
  if (
    product.pricePerKg === null ||
    !Number.isFinite(product.pricePerKg) ||
    product.pricePerKg <= 0
  ) {
    return { size, price: null, isFixed: false };
  }
  return { size, price: roundMoney(product.pricePerKg * size), isFixed: false };
}

export type ProductPriceInfo = {
  pricePerKg: number | null;
  bags: BagPrice[];
  /** True when at least one price (per KG or per bag) is confirmed. */
  hasPrice: boolean;
};

/** Price summary for a product: per-KG price and every available bag size. */
export function getProductPriceInfo(
  product: Pick<Product, "pricePerKg" | "bagPrices" | "availableFormats">
): ProductPriceInfo {
  const bags = product.availableFormats.bags.map((size) => getBagPrice(product, size));
  return {
    pricePerKg: product.pricePerKg,
    bags,
    hasPrice: product.pricePerKg !== null || bags.some((bag) => bag.price !== null),
  };
}
