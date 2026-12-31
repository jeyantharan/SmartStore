"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef } from "react";
import { categories } from "@/data/categories";
import { useCatalog } from "@/components/providers/CatalogProvider";
import { gsap, useGSAP } from "@/lib/gsap";
import { SplitText } from "@/components/motion/SplitText";

/** Desktop: pinned section that scrolls horizontally. Mobile: swipeable row. */
export function CategoryScroller() {
  const { products } = useCatalog();
  const counts = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.slug, products.filter((p) => p.category === c.slug).length])),
    [products],
  );
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        tl.to(el, { x: () => -distance(), ease: "none" }, 0);
        tl.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
        gsap.utils.toArray<HTMLElement>("[data-cat-img]").forEach((img) => {
          tl.fromTo(img, { xPercent: -12 }, { xPercent: 12, ease: "none" }, 0);
        });
      });
      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section ref={section} aria-label="Shop by category" className="relative overflow-hidden md:h-screen">
      <div className="flex h-full flex-col justify-center py-16 md:py-0">
        <div
          ref={track}
          className="flex snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto px-6 pb-4 md:w-max md:snap-none md:overflow-visible md:pb-0 md:pl-[6vw] md:pr-[10vw]"
        >
          <div className="flex w-[80vw] shrink-0 snap-start flex-col justify-center gap-6 pr-6 md:w-[34vw]">
            <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-blood">
              <span className="h-px w-8 bg-blood" /> Collections
            </span>
            <h2 className="font-display text-6xl uppercase leading-[0.88] md:text-8xl">
              <SplitText text="Shop by" className="block" />
              <SplitText text="category" className="block text-blood" delay={0.15} />
            </h2>
            <p className="max-w-sm text-bone-muted">
              From weekend fits to statement pieces. Scroll to explore every collection.
            </p>
          </div>

          {categories.map((c, i) => (
            <Link
              key={c.slug}
              href={`/shop?category=${c.slug}`}
              data-cursor="view"
              className="group relative h-[60vh] w-[72vw] shrink-0 snap-start overflow-hidden rounded-[2rem] bg-ink-800 ring-1 ring-white/10 md:h-[68vh] md:w-[26vw]"
            >
              <div data-cat-img className="absolute inset-[-12%]">
                <Image src={c.image} alt={c.name} fill sizes="(min-width: 768px) 32vw, 80vw" className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-110" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute inset-0 bg-blood/0 mix-blend-multiply transition-colors duration-500 group-hover:bg-blood/40" />

              <span className="text-outline absolute right-5 top-3 font-display text-7xl opacity-60 transition-opacity group-hover:opacity-100">
                0{i + 1}
              </span>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-bone-muted">{counts[c.slug]} products</p>
                  <h3 className="font-display text-5xl uppercase leading-none">{c.name}</h3>
                  <p className="mt-2 max-w-[16rem] text-sm text-bone/80">{c.blurb}</p>
                </div>
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-snow text-coal transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-blood group-hover:text-snow">
                  <ArrowUpRight className="h-6 w-6" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mx-[6vw] mt-10 hidden h-[2px] bg-white/10 md:block">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-blood" />
        </div>
      </div>
    </section>
  );
}
