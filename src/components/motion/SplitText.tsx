"use client";

import { motion, type Variants } from "motion/react";
import type { ElementType } from "react";
import { cn } from "@/lib/utils";

type SplitTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  /** If given, animation is controlled by this flag instead of scrolling into view. */
  start?: boolean;
};

const word: Variants = {
  hidden: { y: "110%", rotate: 6 },
  show: {
    y: "0%",
    rotate: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

/** Reveals a heading word by word, each word sliding up from behind a mask. */
export function SplitText({
  text,
  as: Tag = "span",
  className,
  wordClassName,
  delay = 0,
  stagger = 0.06,
  start,
}: SplitTextProps) {
  const words = text.split(" ");
  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const controlled = start !== undefined;

  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        aria-hidden
        className="inline"
        variants={container}
        initial="hidden"
        {...(controlled
          ? { animate: start ? "show" : "hidden" }
          : { whileInView: "show", viewport: { once: true, amount: 0.4 } })}
      >
        {words.map((w, i) => (
          <span
            key={`${w}-${i}`}
            className="inline-block overflow-hidden pb-[0.08em] align-bottom"
          >
            <motion.span
              variants={word}
              className={cn("inline-block origin-bottom-left", wordClassName)}
            >
              {w}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
