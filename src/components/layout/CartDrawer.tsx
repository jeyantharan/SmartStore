"use client";

import { ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { formatLKR } from "@/lib/format";
import { cartCount, cartSubtotal, useCart } from "@/store/cart";
import { CartLine } from "@/components/cart/CartLine";
import { FreeDeliveryBar } from "@/components/cart/FreeDeliveryBar";
import { ButtonLink } from "@/components/ui/Button";

export function CartDrawer() {
  const isOpen = useCart((s) => s.isOpen);
  const close = useCart((s) => s.close);
  const items = useCart((s) => s.items);
  const subtotal = cartSubtotal(items);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div key="backdrop" className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
      )}
      {isOpen && (
        <motion.aside
          key="drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
          className="fixed bottom-0 right-0 top-0 z-[81] flex w-full max-w-md flex-col border-l border-white/10 bg-ink shadow-[-30px_0_80px_-20px_rgba(225,6,0,.25)]"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", stiffness: 260, damping: 32 }}
        >
          <header className="flex items-center justify-between border-b border-white/10 px-6 py-5">
            <h2 className="font-display text-3xl uppercase">
              Your Bag <span className="text-blood">({cartCount(items)})</span>
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label="Close cart"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition-all duration-300 hover:rotate-90 hover:border-blood hover:bg-blood"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.2 }}
                className="grid h-24 w-24 place-items-center rounded-full bg-blood/10"
              >
                <ShoppingBag className="h-10 w-10 text-blood" />
              </motion.div>
              <p className="font-display text-3xl uppercase">Your bag is empty</p>
              <p className="text-sm text-bone-muted">Looks like you haven&apos;t added anything yet.</p>
              <ButtonLink href="/shop" onClick={close}>
                Start shopping
              </ButtonLink>
            </div>
          ) : (
            <>
              <div className="px-6 pt-4">
                <FreeDeliveryBar subtotal={subtotal} />
              </div>
              <ul data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-6">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <CartLine key={item.key} item={item} onNavigate={close} />
                  ))}
                </AnimatePresence>
              </ul>
              <footer className="space-y-4 border-t border-white/10 px-6 py-5">
                <div className="flex items-center justify-between">
                  <span className="text-bone-muted">Subtotal</span>
                  <span className="text-xl font-bold">{formatLKR(subtotal)}</span>
                </div>
                <p className="text-xs text-bone-muted">Delivery calculated at checkout. Cash on delivery available.</p>
                <div className="grid grid-cols-2 gap-3">
                  <ButtonLink href="/cart" variant="outline" onClick={close}>
                    View bag
                  </ButtonLink>
                  <ButtonLink href="/checkout" onClick={close}>
                    Checkout
                  </ButtonLink>
                </div>
              </footer>
            </>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
