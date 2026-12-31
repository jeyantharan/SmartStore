"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { categories } from "@/data/categories";
import { useCatalog } from "@/components/providers/CatalogProvider";
import { applyFilters, priceBuckets, readFilters, sortOptions, tagOptions } from "@/lib/shopFilters";
import { cn } from "@/lib/utils";
import { ProductCard } from "./ProductCard";
import { FilterPanel } from "./FilterPanel";
import { Button } from "@/components/ui/Button";

const catTabs = [{ slug: "all", name: "All" }, ...categories];

export function ShopClient() {
  const params = useSearchParams();
  const router = useRouter();
  const filters = useMemo(() => readFilters(new URLSearchParams(params.toString())), [params]);
  const { products } = useCatalog();
  const list = useMemo(() => applyFilters(products, filters), [products, filters]);
  const [sheetOpen, setSheetOpen] = useState(false);

  // Search box: local state, synced to ?q= after a short pause.
  const [q, setQ] = useState(filters.q);
  const [prevParamQ, setPrevParamQ] = useState(filters.q);
  if (prevParamQ !== filters.q) {
    setPrevParamQ(filters.q);
    setQ(filters.q);
  }

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v === null || v === "" || (k === "category" && v === "all") || (k === "sort" && v === "featured")) next.delete(k);
      else next.set(k, v);
    }
    const qs = next.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  };

  useEffect(() => {
    if (q === filters.q) return;
    const t = window.setTimeout(() => update({ q: q.trim() || null }), 350);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const chips = [
    filters.tag && { key: "tag", label: tagOptions.find((t) => t.key === filters.tag)?.label ?? filters.tag, clear: { tag: null } },
    filters.price && { key: "price", label: priceBuckets.find((b) => b.key === filters.price)?.label ?? "", clear: { price: null } },
    ...filters.sizes.map((s) => ({ key: `size-${s}`, label: `Size ${s}`, clear: { size: filters.sizes.filter((x) => x !== s).join(",") || null } })),
    ...filters.colors.map((c) => ({ key: `color-${c}`, label: c, clear: { color: filters.colors.filter((x) => x !== c).join(",") || null } })),
    filters.q && { key: "q", label: `“${filters.q}”`, clear: { q: null } },
  ].filter(Boolean) as { key: string; label: string; clear: Record<string, string | null> }[];

  const clearAll = () => router.replace(filters.category !== "all" ? `/shop?category=${filters.category}` : "/shop", { scroll: false });

  return (
    <div className="mx-auto max-w-7xl px-6">
      {/* Category tabs */}
      <LayoutGroup id="shop-cats">
        <div className="-mx-6 overflow-x-auto px-6 pb-2" data-lenis-prevent>
          <div className="flex w-max gap-2">
            {catTabs.map((c) => {
              const on = filters.category === c.slug;
              return (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => update({ category: c.slug })}
                  className={cn(
                    "relative rounded-full border px-5 py-2.5 text-sm font-bold uppercase tracking-wider transition-colors",
                    on ? "border-blood text-snow" : "border-white/10 text-bone-muted hover:border-white/30 hover:text-white",
                  )}
                >
                  {on && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-blood" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                  <span className="relative">{c.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </LayoutGroup>

      {/* Toolbar */}
      <div className="mt-6 flex flex-col gap-4 border-y border-white/10 py-4 md:flex-row md:items-center md:justify-between">
        <label className="flex flex-1 items-center gap-3 rounded-full border border-white/10 bg-ink-800 px-5 transition-colors focus-within:border-blood md:max-w-sm">
          <Search className="h-4 w-4 text-bone-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products…"
            aria-label="Search products"
            className="h-12 w-full bg-transparent text-sm placeholder:text-bone-muted focus:outline-none"
          />
          {q && (
            <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="text-bone-muted hover:text-white">
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
        <div className="flex items-center justify-between gap-3">
          <p className="whitespace-nowrap text-sm text-bone-muted" aria-live="polite">
            <motion.span key={list.length} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="inline-block font-bold text-white">
              {list.length}
            </motion.span>{" "}
            {list.length === 1 ? "product" : "products"}
          </p>
          <div className="flex items-center gap-2">
            <select
              value={filters.sort}
              onChange={(e) => update({ sort: e.target.value })}
              aria-label="Sort products"
              className="h-11 w-32 cursor-pointer rounded-full border border-white/10 bg-ink-800 px-4 text-sm focus:border-blood focus:outline-none sm:w-auto"
            >
              {sortOptions.map((o) => (
                <option key={o.key} value={o.key}>
                  {o.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-ink-800 px-4 text-sm font-semibold lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" /> Filters
              {chips.length > 0 && <span className="grid h-5 w-5 place-items-center rounded-full bg-blood text-[10px]">{chips.length}</span>}
            </button>
          </div>
        </div>
      </div>

      {/* Active filter chips */}
      <AnimatePresence initial={false}>
        {chips.length > 0 && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="flex flex-wrap items-center gap-2 pt-4">
              <AnimatePresence initial={false} mode="popLayout">
                {chips.map((c) => (
                  <motion.button
                    layout
                    key={c.key}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    type="button"
                    onClick={() => update(c.clear)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-blood/15 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-blood/40 transition-colors hover:bg-blood hover:text-snow"
                  >
                    {c.label} <X className="h-3 w-3" />
                  </motion.button>
                ))}
              </AnimatePresence>
              <button type="button" onClick={clearAll} className="ml-1 text-xs font-semibold uppercase tracking-widest text-bone-muted underline-offset-4 hover:text-blood hover:underline">
                Clear all
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-8 grid gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <FilterPanel filters={filters} update={update} />
          </div>
        </aside>

        <div>
          {list.length === 0 ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-5 rounded-3xl border border-dashed border-white/15 px-6 py-24 text-center">
              <motion.span
                animate={{ rotate: [0, -10, 10, -6, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1.5 }}
                className="grid h-20 w-20 place-items-center rounded-full bg-blood/15"
              >
                <Search className="h-8 w-8 text-blood" />
              </motion.span>
              <p className="font-display text-4xl uppercase">Nothing found</p>
              <p className="max-w-sm text-sm text-bone-muted">Try removing a filter or searching for something else.</p>
              <Button onClick={clearAll} variant="outline">
                Clear filters
              </Button>
            </motion.div>
          ) : (
            <motion.div layout className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6">
              <AnimatePresence mode="popLayout">
                {list.map((p, i) => (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, y: 40, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: Math.min(i, 8) * 0.04 }}
                  >
                    <ProductCard product={p} preload={i < 3} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile filter sheet */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div key="sheet-bg" className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSheetOpen(false)} />
        )}
        {sheetOpen && (
          <motion.div
            key="sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Filters"
            className="fixed inset-x-0 bottom-0 z-[81] max-h-[85vh] overflow-y-auto rounded-t-[2rem] border-t border-blood/40 bg-ink p-6 lg:hidden"
            data-lenis-prevent
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 34 }}
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-3xl uppercase">Filters</h2>
              <button type="button" onClick={() => setSheetOpen(false)} aria-label="Close filters" className="grid h-10 w-10 place-items-center rounded-full border border-white/15">
                <X className="h-4 w-4" />
              </button>
            </div>
            <FilterPanel filters={filters} update={update} />
            <div className="sticky bottom-0 mt-6 grid grid-cols-2 gap-3 bg-ink pt-4">
              <Button variant="outline" onClick={clearAll}>
                Clear
              </Button>
              <Button onClick={() => setSheetOpen(false)}>Show {list.length}</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
