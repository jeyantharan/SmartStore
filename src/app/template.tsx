"use client";

import { motion } from "motion/react";

/** Page content fades in after each navigation (the red curtain lifts over it). */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      // Opacity only: a transform here would break GSAP pinning (position: fixed) inside pages.
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
    >
      {children}
    </motion.div>
  );
}
