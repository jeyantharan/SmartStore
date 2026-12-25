"use client";

import { ArrowDownRight, ArrowRight } from "lucide-react";
import { motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { unsplash } from "@/lib/utils";
import { useUI } from "@/store/ui";
import { Magnetic } from "@/components/motion/MagneticButton";
import { SplitText } from "@/components/motion/SplitText";
import { ButtonLink } from "@/components/ui/Button";

const EASE = [0.16, 1, 0.3, 1] as const;

const shots = [
  { id: "1515886657613-9f3515b0c78f", alt: "Model in red outfit", cls: "right-[6%] top-[12%] h-[62%] w-[52%] z-10", speed: 18, delay: 0.2 },
  { id: "1483985988355-763728e1935b", alt: "Shopper with bags", cls: "right-0 bottom-[4%] h-[38%] w-[34%] z-20", speed: 40, delay: 0.4 },
  { id: "1507003211169-0a1dd7228f2d", alt: "Men's street style", cls: "left-[2%] bottom-[10%] h-[40%] w-[36%] z-0", speed: 28, delay: 0.55 },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const start = useUI((s) => s.introDone);

  // Red glow that follows the cursor
  const gx = useMotionValue(0);
  const gy = useMotionValue(0);
  const sx = useSpring(gx, { stiffness: 60, damping: 20 });
  const sy = useSpring(gy, { stiffness: 60, damping: 20 });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
          gsap.to(el, {
            yPercent: -Number(el.dataset.speed),
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
          });
        });
        gsap.to("[data-hero-copy]", {
          yPercent: 25,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        gx.set(e.clientX - r.left - 300);
        gy.set(e.clientY - r.top - 300);
      }}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28"
    >
      {/* Background */}
      <motion.div aria-hidden className="pointer-events-none absolute left-0 top-0 -z-10 h-[600px] w-[600px] red-glow opacity-70 blur-2xl" style={{ x: sx, y: sy }} />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -right-40 -z-10 h-[40rem] w-[40rem] red-glow opacity-50" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_1fr]">
        <div data-hero-copy className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={start ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-2 pr-4 text-xs font-semibold uppercase tracking-[0.25em] text-bone-muted backdrop-blur"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-volt opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-volt" />
            </span>
            New season drop · Jaffna
          </motion.div>

          <h1 className="font-display text-[17vw] uppercase leading-[0.85] tracking-tight sm:text-[13vw] lg:text-[8.5rem]">
            <SplitText text="Style that" start={start} delay={0.1} className="block" />
            <SplitText text="speaks" start={start} delay={0.25} className="block text-blood" />
            <SplitText text="louder." start={start} delay={0.4} className="block text-outline" />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={start ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
            className="mt-7 max-w-md text-base leading-relaxed text-bone-muted md:text-lg"
          >
            Trending fashion, shoes, bags and beauty, picked for Jaffna. Order in a tap on WhatsApp and pay cash on delivery.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={start ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE, delay: 0.85 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <ButtonLink href="/shop" size="lg">
                Shop now <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </Magnetic>
            <Magnetic strength={0.25}>
              <ButtonLink href="/shop?tag=new" size="lg" variant="outline">
                New arrivals
              </ButtonLink>
            </Magnetic>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={start ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 1.1 }}
            className="mt-12 flex gap-10 border-t border-white/10 pt-6"
          >
            {[
              ["10K+", "Happy customers"],
              ["500+", "Styles in store"],
              ["COD", "Island-wide"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-3xl text-white">{v}</dd>
                <dd className="text-xs uppercase tracking-widest text-bone-muted">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Image collage */}
        <div className="relative hidden aspect-[4/5] w-full lg:block">
          {shots.map((s, i) => (
            <motion.div
              key={s.id}
              className={`absolute ${s.cls}`}
              initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.15 }}
              animate={start ? { clipPath: "inset(0% 0% 0% 0%)", scale: 1 } : {}}
              transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1], delay: s.delay }}
            >
              <div data-speed={s.speed} className="relative h-full w-full overflow-hidden rounded-[2rem] ring-1 ring-white/10">
                <Image src={unsplash(s.id, 1000)} alt={s.alt} fill preload={i === 0} sizes="(min-width: 1024px) 28vw, 0px" className="object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
              </div>
            </motion.div>
          ))}

          {/* Rotating badge */}
          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={start ? { scale: 1, rotate: 0 } : {}}
            transition={{ type: "spring", stiffness: 120, damping: 14, delay: 1.1 }}
            className="absolute left-[30%] top-[4%] z-30 grid h-32 w-32 place-items-center"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow" aria-hidden>
              <defs>
                <path id="circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <circle cx="50" cy="50" r="49" className="fill-blood" />
              <text className="fill-white text-[10.5px] font-bold uppercase tracking-[0.2em]">
                <textPath href="#circle">New Season • Smart Store • </textPath>
              </text>
            </svg>
            <ArrowDownRight className="relative h-8 w-8 text-volt" />
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={start ? { opacity: 1 } : {}}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-bone-muted md:flex"
      >
        Scroll
        <span className="relative h-10 w-6 rounded-full border border-white/25">
          <motion.span
            className="absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 rounded-full bg-blood"
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
