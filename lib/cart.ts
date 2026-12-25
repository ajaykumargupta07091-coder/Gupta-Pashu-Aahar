import { getProductById, PRODUCTS, type BagSize, type Product } from "./products";
import { getBagPrice, isOutOfStock, roundMoney } from "./pricing";

export type CartMode = "loose" | "bag";

export type CartItem = {
  /** Unique line id: `${productId}:loose` or `${productId}:bag:${bagSizeKg}` */
  id: string;
  productId: string;
  mode: CartMode;
  /** loose: weight in KG. bag: number of bags. */
  quantity: number;
  bagSizeKg?: BagSize;
};

export const CART_STORAGE_KEY = "gpa_cart_v1";
export const MAX_LOOSE_KG = 100000;
export const MAX_BAGS = 999;

export const QUICK_KG_OPTIONS = [1, 2, 3, 5, 20, 50];

export function makeCartId(productId: string, mode: CartMode, bagSizeKg?: BagSize): string {
  return mode === "loose" ? `${productId}:loose` : `${productId}:bag:${bagSizeKg}`;
}

/** Total weight of one cart line, in KG. */
export function itemWeightKg(item: CartItem): number {
  if (item.mode === "loose") return item.quantity;
  return item.quantity * (item.bagSizeKg ?? 0);
}

export function roundKg(value: number): number {
  return Math.round(value * 1000) / 1000;
}

/** Format a KG value: 20 -> "20", 2.5 -> "2.5". */
export function formatKg(value: number): string {
  const rounded = roundKg(value);
  return rounded.toLocaleString("en-IN", { maximumFractionDigits: 3 });
}

export function formatRupees(value: number): string {
  return value.toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

/** Validate a loose KG value. Returns the clean number or null. */
export function parseLooseKg(raw: string | number): number | null {
  const value = typeof raw === "number" ? raw : Number.parseFloat(raw.replace(",", "."));
  if (!Number.isFinite(value) || value <= 0 || value > MAX_LOOSE_KG) return null;
  return roundKg(value);
}

/** Validate a bag count. Returns a whole number or null. */
export function parseBagCount(raw: string | number): number | null {
  const value = typeof raw === "number" ? raw : Number.parseInt(raw, 10);
  if (!Number.isFinite(value) || value < 1 || value > MAX_BAGS) return null;
  return Math.trunc(value);
}

export function isValidBagSize(value: number): value is BagSize {
  return value === 25 || value === 50;
}

export type CartTotals = {
  itemCount: number;
  totalWeightKg: number;
  /** Sum of confirmed-price lines. `null` when any line has no confirmed price. */
  subtotal: number | null;
  hasUnpriced: boolean;
};

/**
 * Line price in INR, or null when the price is not confirmed.
 *  - Bag line: fixed bag price (if configured) × number of bags,
 *    else pricePerKg × total bag weight.
 *  - Loose line: pricePerKg × KG.
 */
export function getLinePrice(item: CartItem, product: Product | undefined): number | null {
  if (!product) return null;
  if (item.mode === "bag") {
    if (!item.bagSizeKg) return null;
    const bagPrice = getBagPrice(product, item.bagSizeKg).price;
    if (bagPrice === null) return null;
    return roundMoney(bagPrice * item.quantity);
  }
  if (product.pricePerKg === null) return null;
  return roundMoney(item.quantity * product.pricePerKg);
}

export function cartTotals(items: CartItem[], products: Product[] = PRODUCTS): CartTotals {
  let totalWeightKg = 0;
  let subtotal = 0;
  let hasUnpriced = false;

  for (const item of items) {
    const product = products.find((p) => p.id === item.productId);
    totalWeightKg += itemWeightKg(item);
    const line = getLinePrice(item, product);
    if (line === null) {
      hasUnpriced = true;
    } else {
      subtotal += line;
    }
  }

  return {
    itemCount: items.length,
    totalWeightKg: roundKg(totalWeightKg),
    subtotal: items.length > 0 && !hasUnpriced ? roundKg(subtotal) : null,
    hasUnpriced,
  };
}

/** Add or merge a validated item into a cart list. Returns a new array. */
export function mergeCartItem(
  items: CartItem[],
  input: { productId: string; mode: CartMode; quantity: number; bagSizeKg?: BagSize }
): CartItem[] {
  const product = getProductById(input.productId);
  // Out-of-stock products must never be added to the retail cart.
  if (!product || isOutOfStock(product)) return items;

  let quantity = input.quantity;
  if (input.mode === "loose") {
    if (!product.availableFormats.loose) return items;
    quantity = parseLooseKg(quantity) ?? NaN;
  } else {
    if (!input.bagSizeKg || !isValidBagSize(input.bagSizeKg)) return items;
    if (!product.availableFormats.bags.includes(input.bagSizeKg)) return items;
    quantity = parseBagCount(quantity) ?? NaN;
  }
  if (!Number.isFinite(quantity) || quantity <= 0) return items;

  const id = makeCartId(input.productId, input.mode, input.mode === "bag" ? input.bagSizeKg : undefined);
  const existing = items.find((item) => item.id === id);

  if (existing) {
    const merged =
      input.mode === "loose"
        ? parseLooseKg(existing.quantity + quantity)
        : parseBagCount(existing.quantity + quantity);
    if (merged === null) return items;
    return items.map((item) =>
      item.id === id ? { ...item, quantity: merged } : item
    );
  }

  const newItem: CartItem = {
    id,
    productId: input.productId,
    mode: input.mode,
    quantity,
    ...(input.mode === "bag" ? { bagSizeKg: input.bagSizeKg } : {}),
  };
  return [...items, newItem];
}

/** Parse and validate the cart stored in LocalStorage. */
export function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const clean: CartItem[] = [];
    for (const entry of parsed) {
      if (typeof entry !== "object" || entry === null) continue;
      const record = entry as Record<string, unknown>;
      const productId = typeof record.productId === "string" ? record.productId : "";
      const mode = record.mode === "loose" || record.mode === "bag" ? record.mode : null;
      const product = getProductById(productId);
      // Unknown products and out-of-stock products are dropped from the saved cart.
      if (!product || !mode || isOutOfStock(product)) continue;

      if (mode === "loose") {
        const quantity = parseLooseKg(Number(record.quantity));
        if (quantity === null || !product.availableFormats.loose) continue;
        if (clean.some((item) => item.id === makeCartId(productId, "loose"))) continue;
        clean.push({ id: makeCartId(productId, "loose"), productId, mode, quantity });
      } else {
        const bagSize = Number(record.bagSizeKg);
        const quantity = parseBagCount(Number(record.quantity));
        if (quantity === null || !isValidBagSize(bagSize)) continue;
        if (!product.availableFormats.bags.includes(bagSize)) continue;
        const id = makeCartId(productId, "bag", bagSize);
        if (clean.some((item) => item.id === id)) continue;
        clean.push({ id, productId, mode, quantity, bagSizeKg: bagSize });
      }
    }
    return clean;
  } catch {
    return [];
  }
}
