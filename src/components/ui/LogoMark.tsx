"use client";

import { motion, type Variants } from "motion/react";
import { useId } from "react";
import { LOGO } from "@/lib/logo";

const spring = { type: "spring", stiffness: 180, damping: 15 } as const;

const square: Variants = {
  hidden: { scale: 0, rotate: -90 },
  show: { scale: 1, rotate: 0, transition: spring },
};
const heart: Variants = {
  hidden: { scale: 0, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { ...spring, delay: 0.3 } },
};
const bag: Variants = {
  hidden: { x: 90, y: -90, opacity: 0 },
  show: { x: 0, y: 0, opacity: 1, transition: { type: "spring", stiffness: 160, damping: 17, delay: 0.6 } },
  hover: { y: -6, rotate: 3, transition: { type: "spring", stiffness: 300, damping: 12 } },
};
const ring: Variants = {
  hidden: { y: -70, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 260, damping: 9, delay: 0.85 } },
  hover: { rotate: [0, -20, 12, -6, 0], transition: { duration: 0.7 } },
};
const fold: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { delay: 1 } },
};

/**
 * The Smart Store logo mark as an SVG.
 * `intro` plays an assembly animation (square spins in, heart pops, bag drops, handle swings).
 * Hovering makes the bag lift and the handle swing.
 */
export function LogoMark({
  className,
  intro = false,
  title,
}: {
  className?: string;
  intro?: boolean;
  title?: string;
}) {
  // Unique ids: hidden routes stay in the DOM (Activity), so ids must not clash.
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const clip = `${uid}-heart`;
  const top = `${uid}-top`;

  return (
    <motion.svg
      viewBox={`0 0 ${LOGO.width} ${LOGO.height}`}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      initial={intro ? "hidden" : false}
      animate="show"
      whileHover="hover"
      overflow="visible"
    >
      <defs>
        <clipPath id={clip}>
          <path d={LOGO.heart} />
        </clipPath>
        <clipPath id={top}>
          <rect y={-20} width={LOGO.width} height={LOGO.rimClipHeight + 20} />
        </clipPath>
      </defs>

      <motion.rect width={LOGO.width} height={LOGO.squareHeight} fill={LOGO.red} variants={square} />

      <motion.g variants={heart}>
        {/* grey rim along the top of the heart */}
        <path d={LOGO.heart} fill={LOGO.grey} clipPath={`url(#${top})`} transform={`translate(0 -${LOGO.rim})`} />
        <g clipPath={`url(#${clip})`}>
          <rect y={-20} width={LOGO.width} height={LOGO.height + 40} fill="#fff" />
          <motion.path d={LOGO.fold} fill={LOGO.grey} variants={fold} />
          <motion.circle
            cx={LOGO.ring.cx}
            cy={LOGO.ring.cy}
            r={LOGO.ring.r}
            fill="none"
            stroke={LOGO.red}
            strokeWidth={LOGO.ring.width}
            variants={ring}
            style={{ originX: 0.5, originY: 1 }}
          />
          <motion.path d={LOGO.bag} fill={LOGO.red} variants={bag} />
        </g>
      </motion.g>
    </motion.svg>
  );
}
