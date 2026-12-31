"use client";

import { ArrowRight } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useMemo, useState } from "react";
import { useCatalog } from "@/components/providers/CatalogProvider";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/shop/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const tabs = [
  { key: "all", label: "All" },
  { key: "men", label: "Men" },
  { key: "women", label: "Women" },
  { key: "shoes", label: "Shoes" },
  { key: "accessories", label: "Accessories" },
] as const;

export function FeaturedGrid() {
  const { products } = useCatalog();
  const newest = useMemo(() => [...products].sort((a, b) => a.order - b.order), [products]);
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("all");
  const list = (tab === "all" ? newest : newest.filter((p) => p.category === tab)).slice(0, 8);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading eyebrow="Just landed" title="New" accent="arrivals" />
        <LayoutGroup id="featured-tabs">
          <div className="-mx-6 max-w-[100vw] overflow-x-auto px-6 md:mx-0 md:px-0" data-lenis-prevent>
          <div role="tablist" aria-label="Filter new arrivals" className="flex w-max gap-1 rounded-full border border-white/10 bg-ink-800 p-1">
            {tabs.map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => setTab(t.key)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors",
                  tab === t.key ? "text-snow" : "text-bone-muted hover:text-white",
                )}
              >
                {tab === t.key && (
                  <motion.span layoutId="featured-pill" className="absolute inset-0 rounded-full bg-blood" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                )}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
          </div>
        </LayoutGroup>
      </div>

      <motion.div layout className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (i % 4) * 0.08 }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-14 flex justify-center">
        <ButtonLink href="/shop" variant="outline" size="lg">
          View all products <ArrowRight className="h-4 w-4" />
        </ButtonLink>
      </div>
    </section>
  );
}
