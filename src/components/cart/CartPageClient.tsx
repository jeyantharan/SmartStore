"use client";

import { ArrowRight, ShoppingBag } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "@/config/site";
import { formatLKR } from "@/lib/format";
import { cartCount, cartSubtotal, useCart, useCartHydrated } from "@/store/cart";
import { ButtonLink } from "@/components/ui/Button";
import { CartLine } from "./CartLine";
import { FreeDeliveryBar } from "./FreeDeliveryBar";

export function CartPageClient() {
  const hydrated = useCartHydrated();
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const subtotal = cartSubtotal(items);

  if (!hydrated) {
    return <div className="h-80 animate-pulse rounded-3xl bg-ink-800" aria-label="Loading your bag" />;
  }

  if (items.length === 0) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-6 rounded-[2rem] border border-dashed border-white/15 py-24 text-center">
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="grid h-28 w-28 place-items-center rounded-full bg-blood/10"
        >
          <ShoppingBag className="h-12 w-12 text-blood" />
        </motion.div>
        <h2 className="font-display text-5xl uppercase">Your bag is empty</h2>
        <p className="max-w-sm text-bone-muted">Find something you love. New styles land every week.</p>
        <ButtonLink href="/shop" size="lg">
          Start shopping <ArrowRight className="h-4 w-4" />
        </ButtonLink>
      </motion.div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <div>
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <p className="text-sm text-bone-muted">
            <b className="text-white">{cartCount(items)}</b> items
          </p>
          <button type="button" onClick={clear} className="text-xs font-semibold uppercase tracking-widest text-bone-muted hover:text-blood">
            Clear bag
          </button>
        </div>
        <ul>
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <CartLine key={item.key} item={item} />
            ))}
          </AnimatePresence>
        </ul>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="space-y-5 rounded-[2rem] border border-white/10 bg-ink-800 p-7">
          <h2 className="font-display text-3xl uppercase">Summary</h2>
          <FreeDeliveryBar subtotal={subtotal} />
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-bone-muted">Subtotal</dt>
              <dd className="font-semibold">{formatLKR(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-bone-muted">Delivery</dt>
              <dd className="text-bone-muted">
                {subtotal >= siteConfig.delivery.freeOver
                  ? "FREE"
                  : `${formatLKR(siteConfig.delivery.localFee)}–${formatLKR(siteConfig.delivery.islandFee)}`}
              </dd>
            </div>
          </dl>
          <div className="flex items-baseline justify-between border-t border-white/10 pt-4">
            <span className="font-bold">Estimated total</span>
            <motion.span key={subtotal} initial={{ scale: 1.15, color: "#ff2a1f" }} animate={{ scale: 1, color: "#f5f5f5" }} className="text-2xl font-bold">
              {formatLKR(subtotal)}
            </motion.span>
          </div>
          <ButtonLink href="/checkout" size="lg" className="w-full">
            Checkout <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <p className="text-center text-xs text-bone-muted">You&apos;ll confirm your order on WhatsApp. Pay cash on delivery.</p>
        </div>
      </aside>
    </div>
  );
}
