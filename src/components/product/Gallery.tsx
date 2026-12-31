"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { type Ref, useState } from "react";
import { cn } from "@/lib/utils";

export function Gallery({
  images,
  name,
  mediaRef,
}: {
  images: string[];
  name: string;
  mediaRef?: Ref<HTMLDivElement>;
}) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);

  const go = (next: number) => {
    const n = (next + images.length) % images.length;
    setDir(n > index ? 1 : -1);
    setIndex(n);
  };

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      {/* Thumbnails: a swipeable row on phones, a column beside the photo on larger screens */}
      <div className="-mx-1 flex gap-3 overflow-x-auto px-1 py-1 md:mx-0 md:flex-col md:overflow-visible md:px-0" data-lenis-prevent>
        {images.map((src, i) => (
          <button
            key={src + i}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show image ${i + 1}`}
            aria-current={i === index}
            className={cn(
              "relative h-20 w-16 shrink-0 overflow-hidden rounded-xl ring-2 transition-all duration-300 md:h-24 md:w-20",
              i === index ? "ring-blood" : "opacity-50 ring-transparent hover:opacity-100",
            )}
          >
            <Image src={src} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>

      {/* Main image */}
      <div
        ref={mediaRef}
        className="relative aspect-[4/5] w-full min-w-0 flex-1 overflow-hidden rounded-[2rem] bg-ink-800 ring-1 ring-white/10 md:cursor-zoom-in"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onPointerLeave={() => setZoom(null)}
      >
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={index}
            custom={dir}
            className="absolute inset-0"
            initial={{ clipPath: dir > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0%)" }}
            exit={{ opacity: 0.4, transition: { duration: 0.6 } }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(index + 1);
              else if (info.offset.x > 60) go(index - 1);
            }}
          >
            <Image
              src={images[index]}
              alt={`${name}, image ${index + 1}`}
              fill
              preload={index === 0}
              sizes="(min-width: 1024px) 45vw, 100vw"
              draggable={false}
              className="object-cover transition-transform duration-300 ease-out"
              style={{
                transformOrigin: zoom ? `${zoom.x}% ${zoom.y}%` : "center",
                transform: zoom ? "scale(1.8)" : "scale(1)",
              }}
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-1.5 md:hidden">
          {images.map((_, i) => (
            <span key={i} className={cn("h-1.5 rounded-full transition-all", i === index ? "w-6 bg-blood" : "w-1.5 bg-snow/50")} />
          ))}
        </div>
      </div>
    </div>
  );
}
