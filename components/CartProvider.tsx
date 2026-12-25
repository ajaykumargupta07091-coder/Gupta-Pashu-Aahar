"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  CART_STORAGE_KEY,
  cartTotals,
  mergeCartItem,
  parseBagCount,
  parseLooseKg,
  parseStoredCart,
  type CartItem,
  type CartMode,
} from "@/lib/cart";
import type { BagSize } from "@/lib/products";

export type AddItemInput = {
  productId: string;
  mode: CartMode;
  quantity: number;
  bagSizeKg?: BagSize;
};

type CartContextValue = {
  items: CartItem[];
  hydrated: boolean;
  addItem: (input: AddItemInput) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  itemCount: number;
  totalWeightKg: number;
  subtotal: number | null;
  hasUnpriced: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load the saved cart from LocalStorage after mount.
  useEffect(() => {
    let raw: string | null = null;
    try {
      raw = window.localStorage.getItem(CART_STORAGE_KEY);
    } catch {
      raw = null;
    }
    setItems(parseStoredCart(raw));
    setHydrated(true);
  }, []);

  // Save every change back to LocalStorage.
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors (private mode or full storage).
    }
  }, [items, hydrated]);

  const addItem = useCallback((input: AddItemInput) => {
    setItems((current) => mergeCartItem(current, input));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setItems((current) =>
      current.map((item) => {
        if (item.id !== id) return item;
        if (item.mode === "loose") {
          const clean = parseLooseKg(quantity);
          return clean === null ? item : { ...item, quantity: clean };
        }
        const clean = parseBagCount(quantity);
        return clean === null ? item : { ...item, quantity: clean };
      })
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totals = useMemo(() => cartTotals(items), [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      hydrated,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      itemCount: totals.itemCount,
      totalWeightKg: totals.totalWeightKg,
      subtotal: totals.subtotal,
      hasUnpriced: totals.hasUnpriced,
    }),
    [items, hydrated, addItem, updateQuantity, removeItem, clearCart, totals]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
