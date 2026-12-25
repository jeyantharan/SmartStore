import type { ReactNode } from "react";
import { Marquee } from "@/components/motion/Marquee";
import { SplitText } from "@/components/motion/SplitText";

/** Big animated page title with a faint outlined ticker behind it. */
export function PageHeader({
  eyebrow,
  title,
  accent,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden pb-14 pt-36">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 red-glow opacity-40" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-24 opacity-[0.12]">
        <Marquee duration={60}>
          <span className="text-outline px-6 font-display text-[12rem] uppercase leading-none">
            {title} {accent} ✦ Smart Store ✦
          </span>
        </Marquee>
      </div>
      <div className="relative mx-auto max-w-7xl px-6">
        <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-blood">
          <span className="h-px w-8 bg-blood" />
          {eyebrow}
        </span>
        <h1 className="mt-4 font-display text-6xl uppercase leading-[0.88] md:text-8xl">
          <SplitText text={title} className="block" />
          {accent && <SplitText text={accent} className="block text-blood" delay={0.12} />}
        </h1>
        {children}
      </div>
    </header>
  );
}
