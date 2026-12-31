"use client";

import { Heart, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Product } from "@/data/products";
import { flyToCart } from "@/lib/flyToCart";
import { discountPercent } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { Tilt } from "@/components/motion/Tilt";
import { Price } from "@/components/ui/Price";
import { Stars } from "@/components/ui/Stars";

export function ProductCard({
  product,
  preload = false,
  className,
}: {
  product: Product;
  preload?: boolean;
  className?: string;
}) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const add = useCart((s) => s.add);
  const wished = useWishlist((s) => s.ids.includes(product.id));
  const toggleWish = useWishlist((s) => s.toggle);
  const [added, setAdded] = useState<string | null>(null);
  // Touch screens: the quick-add panel opens from a small "+" button instead of on hover.
  const [panelOpen, setPanelOpen] = useState(false);

  const discount = discountPercent(product.price, product.salePrice);
  const isNew = product.tags.includes("new");
  const multiSize = product.sizes.length > 1;
  const href = `/product/${product.slug}`;

  const quickAdd = (size: string) => {
    add({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.salePrice ?? product.price,
      size,
      color: product.colors[0]?.name,
    });
    flyToCart(mediaRef.current);
    setAdded(size);
    window.setTimeout(() => {
      setAdded(null);
      setPanelOpen(false);
    }, 1400);
  };

  return (
    <Tilt className={cn("group/card relative", className)} max={6}>
      <div
        ref={mediaRef}
        data-cursor="view"
        className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-ink-800 ring-1 ring-white/5 transition-shadow duration-500 group-hover/card:shadow-[0_25px_60px_-20px_rgba(225,6,0,.55)]"
      >
        <Link href={href} aria-label={product.name} className="absolute inset-0 block">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            preload={preload}
            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw"
            className={cn(
              "object-cover transition-[transform,opacity] duration-700 ease-out-expo group-hover/card:scale-110",
              product.images[1] && "group-hover/card:opacity-0",
            )}
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt=""
              fill
              sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw"
              className="scale-110 object-cover opacity-0 transition-[transform,opacity] duration-700 ease-out-expo group-hover/card:scale-100 group-hover/card:opacity-100"
            />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/card:opacity-100" />
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="rounded-full bg-volt px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-coal">
              -{discount}%
            </span>
          )}
          {isNew && (
            <span className="rounded-full bg-blood px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-snow">
              New
            </span>
          )}
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.75 }}
          onClick={() => toggleWish(product.id)}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={wished}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-ink/60 backdrop-blur-md transition-colors hover:bg-ink"
        >
          <motion.span
            key={String(wished)}
            initial={{ scale: wished ? 0.2 : 1 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 12 }}
          >
            <Heart className={cn("h-[18px] w-[18px]", wished ? "fill-blood text-blood" : "text-white")} />
          </motion.span>
        </motion.button>

        {/* Touch screens: "+" opens the quick-add panel */}
        <button
          type="button"
          onClick={() => setPanelOpen(true)}
          aria-label={`Quick add ${product.name}`}
          className={cn(
            "absolute bottom-3 right-3 hidden h-10 w-10 place-items-center rounded-full bg-blood text-snow shadow-lg transition-all duration-300 [@media(hover:none)]:grid",
            panelOpen && "scale-0 opacity-0",
          )}
        >
          <Plus className="h-5 w-5" />
        </button>

        {/* Quick add: slides up on hover (desktop) or after tapping "+" (touch) */}
        <div
          className={cn(
            "absolute inset-x-2 bottom-2 translate-y-[130%] transition-transform duration-500 ease-out-expo sm:inset-x-3 sm:bottom-3 [@media(hover:hover)]:group-hover/card:translate-y-0",
            panelOpen && "translate-y-0",
          )}
        >
          <div className="rounded-xl border border-white/10 bg-ink/85 p-2 backdrop-blur-md">
            <AnimatePresence mode="wait" initial={false}>
              {added ? (
                <motion.p
                  key="added"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="py-1.5 text-center text-xs font-bold uppercase tracking-widest text-blood-glow"
                >
                  Added{added !== "One Size" ? ` · ${added}` : ""} ✓
                </motion.p>
              ) : multiSize ? (
                <motion.div key="sizes" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <p className="mb-1.5 text-center text-[10px] font-semibold uppercase tracking-widest text-bone-muted">
                    Quick add
                  </p>
                  <div className="flex flex-wrap justify-center gap-1">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => quickAdd(s)}
                        aria-label={`Add ${product.name} size ${s} to bag`}
                        className="min-w-8 rounded-md border border-white/10 px-1.5 py-1 text-[11px] font-bold transition-colors hover:border-blood hover:bg-blood"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.button
                  key="add"
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => quickAdd(product.sizes[0])}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-blood py-2 text-xs font-bold uppercase tracking-widest transition-colors hover:bg-blood-dark"
                >
                  <Plus className="h-3.5 w-3.5" /> Add to bag
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-1.5 px-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bone-muted">{product.category}</p>
          <div className="flex -space-x-1">
            {product.colors.slice(0, 4).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="h-3.5 w-3.5 rounded-full border-2 border-ink"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
        <Link href={href} className="block truncate font-semibold transition-colors hover:text-blood">
          {product.name}
        </Link>
        <Stars rating={product.rating} reviews={product.reviews} />
        <Price price={product.price} salePrice={product.salePrice} />
      </div>
    </Tilt>
  );
}
