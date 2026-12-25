"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";

const EASE = [0.76, 0, 0.24, 1] as const;

function Curtain() {
  const pathname = usePathname();
  const [prev, setPrev] = useState(pathname);
  const [count, setCount] = useState(0);

  // Count navigations (React's "adjust state during render" pattern).
  if (prev !== pathname) {
    setPrev(pathname);
    setCount((c) => c + 1);
  }

  if (count === 0) return null;

  return (
    <div key={count} aria-hidden className="pointer-events-none fixed inset-0 z-[150]">
      <motion.div
        className="absolute inset-0 bg-ink"
        initial={{ y: "0%" }}
        animate={{ y: "-100%" }}
        transition={{ duration: 0.75, ease: EASE, delay: 0.25 }}
      />
      <motion.div
        className="absolute inset-0 flex items-center justify-center bg-blood"
        initial={{ y: "0%" }}
        animate={{ y: "-100%" }}
        transition={{ duration: 0.75, ease: EASE, delay: 0.38 }}
      >
        <motion.span
          className="font-brand text-5xl font-bold text-white md:text-7xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: [0, 1, 1, 0], y: [30, 0, 0, -30] }}
          transition={{ duration: 0.6, times: [0, 0.3, 0.7, 1] }}
        >
          Smart Store
        </motion.span>
      </motion.div>
    </div>
  );
}

/** Red curtain that wipes up after every route change. */
export function RouteTransition() {
  return (
    <Suspense fallback={null}>
      <Curtain />
    </Suspense>
  );
}
