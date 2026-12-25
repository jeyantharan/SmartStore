"use client";

import { Trash2 } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { formatLKR } from "@/lib/format";
import { type CartItem, useCart } from "@/store/cart";
import { QuantityInput } from "@/components/ui/QuantityInput";

export function CartLine({ item, onNavigate }: { item: CartItem; onNavigate?: () => void }) {
  const remove = useCart((s) => s.remove);
  const setQty = useCart((s) => s.setQty);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60, height: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="flex gap-4 overflow-hidden border-b border-white/10 py-4"
    >
      <Link
        href={`/product/${item.slug}`}
        onClick={onNavigate}
        className="relative h-28 w-22 shrink-0 overflow-hidden rounded-xl bg-ink-700"
      >
        <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/product/${item.slug}`}
            onClick={onNavigate}
            className="line-clamp-2 font-semibold leading-snug transition-colors hover:text-blood"
          >
            {item.name}
          </Link>
          <button
            type="button"
            onClick={() => remove(item.key)}
            aria-label={`Remove ${item.name}`}
            className="shrink-0 rounded-full p-1.5 text-bone-muted transition-colors hover:bg-blood/15 hover:text-blood"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-1 text-xs text-bone-muted">
          {[item.size && item.size !== "One Size" ? `Size ${item.size}` : null, item.color]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <QuantityInput size="sm" value={item.qty} onChange={(q) => setQty(item.key, q)} />
          <span className="font-bold">{formatLKR(item.price * item.qty)}</span>
        </div>
      </div>
    </motion.li>
  );
}
