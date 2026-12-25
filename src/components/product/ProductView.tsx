"use client";

import { Banknote, Check, Heart, RotateCcw, ShoppingBag, Truck } from "lucide-react";
import { AnimatePresence, motion, useAnimate } from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { getCategory } from "@/data/categories";
import type { Product } from "@/data/products";
import { flyToCart } from "@/lib/flyToCart";
import { discountPercent, formatLKR } from "@/lib/format";
import { cn } from "@/lib/utils";
import { buildBuyNowMessage, getWhatsAppUrl } from "@/lib/whatsapp";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { SplitText } from "@/components/motion/SplitText";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Price } from "@/components/ui/Price";
import { QuantityInput } from "@/components/ui/QuantityInput";
import { Stars } from "@/components/ui/Stars";
import { AccordionItem } from "./Accordion";
import { Gallery } from "./Gallery";

export function ProductView({ product }: { product: Product }) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const [sizeScope, shake] = useAnimate();
  const needsSize = product.sizes.length > 1;
  const [size, setSize] = useState<string | null>(needsSize ? null : product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]?.name);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const add = useCart((s) => s.add);
  const openCart = useCart((s) => s.open);
  const wished = useWishlist((s) => s.ids.includes(product.id));
  const toggleWish = useWishlist((s) => s.toggle);

  const price = product.salePrice ?? product.price;
  const discount = discountPercent(product.price, product.salePrice);
  const category = getCategory(product.category);

  const requireSize = () => {
    if (size) return true;
    setSizeError(true);
    if (sizeScope.current) shake(sizeScope.current, { x: [0, -10, 10, -6, 6, 0] }, { duration: 0.45 });
    return false;
  };

  const onAdd = () => {
    if (!requireSize()) return;
    add(
      { productId: product.id, slug: product.slug, name: product.name, image: product.images[0], price, size: size ?? undefined, color },
      qty,
    );
    flyToCart(mediaRef.current);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const buyNowUrl = getWhatsAppUrl(
    buildBuyNowMessage({ name: product.name, size: size ?? undefined, color, qty, price }, `${siteConfig.url}/product/${product.slug}`),
  );

  return (
    <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className="lg:sticky lg:top-28 lg:self-start">
        <Gallery images={product.images} name={product.name} mediaRef={mediaRef} />
      </motion.div>

      <div className="flex flex-col">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-wrap items-center gap-3">
          {category && (
            <Link href={`/shop?category=${category.slug}`} className="text-xs font-bold uppercase tracking-[0.3em] text-blood hover:underline">
              {category.name}
            </Link>
          )}
          {product.tags.includes("new") && <span className="rounded-full bg-blood px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">New</span>}
          {discount > 0 && <span className="rounded-full bg-volt px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-ink">Save {discount}%</span>}
        </motion.div>

        <SplitText as="h1" text={product.name} className="mt-4 block font-display text-5xl uppercase leading-[0.92] md:text-6xl" stagger={0.05} start />

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-5 space-y-5">
          <Stars rating={product.rating} reviews={product.reviews} />
          <Price price={product.price} salePrice={product.salePrice} size="lg" />
          <p className="max-w-lg leading-relaxed text-bone-muted">{product.description}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="mt-8 space-y-7">
          {/* Colour */}
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-bone-muted">
              Colour: <span className="text-white">{color}</span>
            </p>
            <div className="flex gap-3">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColor(c.name)}
                  aria-label={c.name}
                  aria-pressed={color === c.name}
                  className="relative grid h-11 w-11 place-items-center rounded-full"
                >
                  {color === c.name && (
                    <motion.span layoutId={`color-ring-${product.id}`} className="absolute inset-0 rounded-full ring-2 ring-blood" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                  )}
                  <span className="h-8 w-8 rounded-full border border-white/20" style={{ backgroundColor: c.hex }} />
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          {needsSize && (
            <div ref={sizeScope}>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-bone-muted">
                Size: <span className="text-white">{size ?? "Select"}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setSize(s);
                      setSizeError(false);
                    }}
                    aria-pressed={size === s}
                    className={cn(
                      "relative h-12 min-w-14 rounded-xl border px-3 text-sm font-bold transition-colors",
                      size === s ? "border-blood text-white" : "border-white/15 text-bone-muted hover:border-white/50 hover:text-white",
                      sizeError && !size && "border-blood/60",
                    )}
                  >
                    {size === s && (
                      <motion.span layoutId={`size-pill-${product.id}`} className="absolute inset-0 rounded-[10px] bg-blood" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                    )}
                    <span className="relative">{s}</span>
                  </button>
                ))}
              </div>
              <AnimatePresence>
                {sizeError && !size && (
                  <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-2 text-sm font-semibold text-blood-glow" role="alert">
                    Please select a size
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Qty + actions */}
          <div className="flex flex-wrap items-center gap-3">
            <QuantityInput value={qty} onChange={setQty} />
            <motion.button
              type="button"
              onClick={onAdd}
              whileTap={{ scale: 0.97 }}
              className={cn(
                "relative flex h-12 flex-1 items-center justify-center gap-2 overflow-hidden rounded-full px-8 text-sm font-bold uppercase tracking-widest transition-colors",
                added ? "bg-white text-ink" : "bg-blood text-white shadow-[0_10px_40px_-10px_rgba(225,6,0,.8)] hover:bg-blood-dark",
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                {added ? (
                  <motion.span key="ok" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="flex items-center gap-2">
                    <Check className="h-4 w-4" /> Added to bag
                  </motion.span>
                ) : (
                  <motion.span key="add" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="flex items-center gap-2">
                    <ShoppingBag className="h-4 w-4" /> Add to bag · {formatLKR(price * qty)}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              onClick={() => toggleWish(product.id)}
              aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={wished}
              className="grid h-12 w-12 place-items-center rounded-full border border-white/15 transition-colors hover:border-blood"
            >
              <motion.span key={String(wished)} initial={{ scale: wished ? 0.2 : 1 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 12 }}>
                <Heart className={cn("h-5 w-5", wished && "fill-blood text-blood")} />
              </motion.span>
            </motion.button>
          </div>

          <a
            href={buyNowUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => {
              if (!requireSize()) e.preventDefault();
            }}
            className="group flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 text-sm font-bold uppercase tracking-widest transition-colors hover:border-[#25D366] hover:text-[#25D366]"
          >
            <WhatsAppIcon className="h-5 w-5 transition-transform group-hover:scale-110" /> Buy now on WhatsApp
          </a>

          <AnimatePresence>
            {added && (
              <motion.button initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} type="button" onClick={openCart} className="text-sm font-semibold text-blood underline-offset-4 hover:underline">
                View bag & checkout →
              </motion.button>
            )}
          </AnimatePresence>

          <ul className="grid gap-3 rounded-2xl border border-white/10 bg-ink-800 p-5 text-sm sm:grid-cols-3">
            {[
              { Icon: Banknote, t: "Cash on delivery" },
              { Icon: Truck, t: `Free over ${formatLKR(siteConfig.delivery.freeOver)}` },
              { Icon: RotateCcw, t: "7-day exchange" },
            ].map(({ Icon, t }) => (
              <li key={t} className="flex items-center gap-2 text-bone-muted">
                <Icon className="h-4 w-4 shrink-0 text-blood" /> {t}
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="mt-8">
          <AccordionItem title="Product details" defaultOpen>
            <ul className="list-inside list-disc space-y-1 marker:text-blood">
              {product.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </AccordionItem>
          <AccordionItem title="Delivery">
            Same-day delivery within Jaffna town for orders confirmed before 2 PM. Island-wide delivery in 2–4 working days. Delivery fee{" "}
            {formatLKR(siteConfig.delivery.localFee)} in Jaffna, {formatLKR(siteConfig.delivery.islandFee)} elsewhere, free over{" "}
            {formatLKR(siteConfig.delivery.freeOver)}.
          </AccordionItem>
          <AccordionItem title="Exchanges">
            Exchange unworn items with tags within 7 days. Message us on WhatsApp with your order ID and we&apos;ll arrange it.
          </AccordionItem>
        </div>
      </div>
    </div>
  );
}
