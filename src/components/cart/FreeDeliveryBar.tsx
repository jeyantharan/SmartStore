"use client";

import { Truck } from "lucide-react";
import { motion } from "motion/react";
import { formatLKR } from "@/lib/format";
import { freeDeliveryProgress } from "@/lib/pricing";

export function FreeDeliveryBar({ subtotal }: { subtotal: number }) {
  const { remaining, percent } = freeDeliveryProgress(subtotal);
  return (
    <div className="rounded-2xl border border-white/10 bg-ink-800 p-4">
      <p className="flex items-center gap-2 text-sm">
        <Truck className="h-4 w-4 text-blood" />
        {remaining > 0 ? (
          <span>
            Add <b className="text-white">{formatLKR(remaining)}</b> more for{" "}
            <b className="text-highlight">FREE delivery</b>
          </span>
        ) : (
          <span>
            You&apos;ve unlocked <b className="text-highlight">FREE delivery</b> 🎉
          </span>
        )}
      </p>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink-600">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-blood-dark via-blood to-blood-glow"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}
