"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { animate, motion, useMotionValue } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { byTag } from "@/data/products";
import { useCatalog } from "@/components/providers/CatalogProvider";
import { ProductCard } from "@/components/shop/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Draggable carousel with arrow controls. */
export function BestSellers() {
  const { products } = useCatalog();
  const items = useMemo(() => byTag(products, "bestseller"), [products]);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [limit, setLimit] = useState(0);
  const dragging = useRef(false);

  useEffect(() => {
    const measure = () => {
      if (!viewport.current || !track.current) return;
      setLimit(Math.max(0, track.current.scrollWidth - viewport.current.clientWidth));
    };
    const ro = new ResizeObserver(measure);
    if (viewport.current) ro.observe(viewport.current);
    if (track.current) ro.observe(track.current);
    return () => ro.disconnect();
  }, []);

  const step = (dir: 1 | -1) => {
    const w = viewport.current?.clientWidth ?? 600;
    const next = Math.min(0, Math.max(-limit, x.get() - dir * w * 0.8));
    animate(x, next, { type: "spring", stiffness: 200, damping: 30 });
  };

  return (
    <section className="py-24">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 md:flex-row md:items-end">
        <SectionHeading eyebrow="Loved in Jaffna" title="Best" accent="sellers" />
        <div className="flex items-center gap-3">
          <span className="mr-2 hidden text-xs uppercase tracking-widest text-bone-muted md:inline">Drag or use arrows</span>
          {([-1, 1] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => step(d)}
              aria-label={d === -1 ? "Previous products" : "Next products"}
              className="grid h-14 w-14 place-items-center rounded-full border border-white/15 transition-all duration-300 hover:scale-105 hover:border-blood hover:bg-blood"
            >
              {d === -1 ? <ArrowLeft className="h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
            </button>
          ))}
        </div>
      </div>

      <div ref={viewport} className="mx-auto mt-14 max-w-7xl overflow-hidden px-6">
        <motion.div
          ref={track}
          drag="x"
          dragConstraints={{ left: -limit, right: 0 }}
          dragElastic={0.12}
          style={{ x }}
          onDragStart={() => (dragging.current = true)}
          onDragEnd={() => window.setTimeout(() => (dragging.current = false), 50)}
          onClickCapture={(e) => {
            if (dragging.current) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
          className="flex w-max cursor-grab select-none gap-5 active:cursor-grabbing [&_a]:[-webkit-user-drag:none] [&_img]:pointer-events-none"
        >
          {items.map((p) => (
            <div key={p.id} className="w-[68vw] shrink-0 sm:w-[40vw] md:w-[28vw] lg:w-[280px]">
              <ProductCard product={p} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
