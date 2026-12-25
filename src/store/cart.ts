"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type CartItem = {
  /** productId + size + color */
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  size?: string;
  color?: string;
  qty: number;
};

type AddInput = Omit<CartItem, "key" | "qty">;

type CartState = {
  items: CartItem[];
  isOpen: boolean;
  /** Increments on every add; used to bounce the cart badge. */
  addedPulse: number;
  add: (item: AddInput, qty?: number) => void;
  remove: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
};

export const itemKey = (productId: string, size?: string, color?: string) =>
  [productId, size ?? "-", color ?? "-"].join("|");

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      addedPulse: 0,
      add: (item, qty = 1) =>
        set((state) => {
          const key = itemKey(item.productId, item.size, item.color);
          const existing = state.items.find((i) => i.key === key);
          const items = existing
            ? state.items.map((i) =>
                i.key === key ? { ...i, qty: Math.min(i.qty + qty, 20) } : i,
              )
            : [...state.items, { ...item, key, qty }];
          return { items, addedPulse: state.addedPulse + 1 };
        }),
      remove: (key) =>
        set((state) => ({ items: state.items.filter((i) => i.key !== key) })),
      setQty: (key, qty) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.key === key ? { ...i, qty: Math.max(1, Math.min(qty, 20)) } : i,
          ),
        })),
      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
    }),
    {
      name: "smart-store-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
      // Rehydrated after mount by <StoreHydration /> to avoid hydration mismatches.
      skipHydration: true,
    },
  ),
);

export const cartCount = (items: CartItem[]) =>
  items.reduce((n, i) => n + i.qty, 0);
export const cartSubtotal = (items: CartItem[]) =>
  items.reduce((n, i) => n + i.qty * i.price, 0);

const subscribeHydration = (cb: () => void) =>
  useCart.persist.onFinishHydration(cb);

/** True once the saved cart has been read from localStorage. */
export function useCartHydrated() {
  return useSyncExternalStore(
    subscribeHydration,
    () => useCart.persist.hasHydrated(),
    () => false,
  );
}
