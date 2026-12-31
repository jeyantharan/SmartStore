"use client";

import { Heart } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCatalog } from "@/components/providers/CatalogProvider";
import { useWishlist, useWishlistHydrated } from "@/store/wishlist";
import { ButtonLink } from "@/components/ui/Button";
import { ProductCard } from "./ProductCard";

export function WishlistClient() {
  const { products } = useCatalog();
  const hydrated = useWishlistHydrated();
  const ids = useWishlist((s) => s.ids);
  const list = products.filter((p) => ids.includes(p.id));

  if (!hydrated) return <div className="h-80 animate-pulse rounded-3xl bg-ink-800" />;

  if (list.length === 0) {
    return (
      <div className="flex flex-col items-center gap-6 rounded-[2rem] border border-dashed border-white/15 py-24 text-center">
        <motion.div animate={{ scale: [1, 1.15, 1, 1.1, 1] }} transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 0.6 }} className="grid h-28 w-28 place-items-center rounded-full bg-blood/10">
          <Heart className="h-12 w-12 fill-blood text-blood" />
        </motion.div>
        <h2 className="font-display text-5xl uppercase">No favourites yet</h2>
        <p className="max-w-sm text-bone-muted">Tap the heart on any product to save it here for later.</p>
        <ButtonLink href="/shop" size="lg">
          Explore products
        </ButtonLink>
      </div>
    );
  }

  return (
    <motion.div layout className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
      <AnimatePresence mode="popLayout">
        {list.map((p) => (
          <motion.div key={p.id} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.85 }}>
            <ProductCard product={p} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
