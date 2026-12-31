"use client";

import { ArrowRight, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { categories } from "@/data/categories";
import { finalPrice, type Product } from "@/data/products";
import { useCatalog } from "@/components/providers/CatalogProvider";
import { formatLKR } from "@/lib/format";
import { useUI } from "@/store/ui";

export function searchProducts(products: Product[], q: string) {
  const term = q.trim().toLowerCase();
  if (!term) return [];
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(term) ||
      p.category.includes(term) ||
      p.colors.some((c) => c.name.toLowerCase().includes(term)),
  );
}

export function SearchOverlay() {
  const open = useUI((s) => s.searchOpen);
  const setOpen = useUI((s) => s.setSearchOpen);
  const router = useRouter();
  const { products } = useCatalog();
  const [q, setQ] = useState("");
  const results = useMemo(() => searchProducts(products, q).slice(0, 6), [products, q]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const close = () => {
    setOpen(false);
    setQ("");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div key="bg" className="fixed inset-0 z-[85] bg-black/70 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
      )}
      {open && (
        <motion.div
          key="panel"
          role="dialog"
          aria-modal="true"
          aria-label="Search"
          className="fixed inset-x-0 top-0 z-[86] border-b border-blood/40 bg-ink"
          initial={{ y: "-100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="mx-auto max-w-4xl px-6 pb-10 pt-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
                close();
              }}
              className="flex items-center gap-4 border-b-2 border-white/15 pb-4 focus-within:border-blood"
            >
              <Search className="h-7 w-7 shrink-0 text-blood" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search dresses, sneakers, perfume…"
                aria-label="Search products"
                className="w-full bg-transparent font-display text-3xl uppercase tracking-wide placeholder:text-ink-600 focus:outline-none md:text-5xl"
              />
              <button type="button" onClick={close} aria-label="Close search" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 transition-colors hover:border-blood hover:bg-blood">
                <X className="h-5 w-5" />
              </button>
            </form>

            {q.trim() === "" ? (
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="mr-2 self-center text-xs uppercase tracking-widest text-bone-muted">Popular:</span>
                {categories.map((c) => (
                  <Link key={c.slug} href={`/shop?category=${c.slug}`} onClick={close} className="rounded-full border border-white/15 px-4 py-1.5 text-sm transition-colors hover:border-blood hover:bg-blood">
                    {c.name}
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mt-6">
                {results.length === 0 ? (
                  <p className="text-bone-muted">No products match &ldquo;{q}&rdquo;.</p>
                ) : (
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {results.map((p, i) => (
                      <motion.li key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                        <Link href={`/product/${p.slug}`} onClick={close} className="group flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-ink-800">
                          <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-ink-700">
                            <Image src={p.images[0]} alt="" fill sizes="56px" className="object-cover" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-semibold group-hover:text-blood">{p.name}</span>
                            <span className="text-sm text-bone-muted">{formatLKR(finalPrice(p))}</span>
                          </span>
                          <ArrowRight className="h-4 w-4 -translate-x-2 text-blood opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                )}
                <button
                  type="submit"
                  onClick={() => {
                    router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
                    close();
                  }}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-blood hover:underline"
                >
                  See all results <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
