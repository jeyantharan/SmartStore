"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { INTRO_KEY } from "@/lib/constants";
import { useUI } from "@/store/ui";
import { LogoMark } from "@/components/ui/LogoMark";

const EASE = [0.76, 0, 0.24, 1] as const;
const WORD = "Smart Store".split("");

const noop = () => () => {};
function shouldSkip() {
  try {
    return (
      sessionStorage.getItem(INTRO_KEY) !== null ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  } catch {
    return true;
  }
}

/** Intro shown once per browser session: letters rise, a red line fills, then curtains lift. */
export function Preloader() {
  const setIntroDone = useUI((s) => s.setIntroDone);
  const skip = useSyncExternalStore(noop, shouldSkip, () => false);
  const [finished, setFinished] = useState(false);
  const visible = !skip && !finished;

  useEffect(() => {
    if (skip) {
      setIntroDone();
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const t = window.setTimeout(() => {
      setFinished(true);
      setIntroDone();
      document.documentElement.style.overflow = "";
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {}
    }, 2700);
    return () => {
      window.clearTimeout(t);
      document.documentElement.style.overflow = "";
    };
  }, [skip, setIntroDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="red"
          aria-hidden
          className="preloader fixed inset-0 z-[199] bg-blood"
          exit={{ y: "-100%", transition: { duration: 1, ease: EASE, delay: 0.15 } }}
        />
      )}
      {visible && (
        <motion.div
          key="black"
          role="status"
          aria-label="Loading Smart Store"
          className="preloader fixed inset-0 z-[200] flex flex-col items-center justify-center gap-5 bg-ink"
          exit={{ y: "-100%", transition: { duration: 0.9, ease: EASE } }}
        >
          <LogoMark intro title="Smart Store" className="h-40 w-auto md:h-56" />
          <div className="-mt-2 flex overflow-hidden pb-1 font-brand text-5xl font-bold text-gold md:text-[4rem]">
            {WORD.map((ch, i) => (
              <motion.span
                key={i}
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 1 + i * 0.04 }}
              >
                {ch === " " ? "\u00A0" : ch}
              </motion.span>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-[10px] font-extrabold uppercase tracking-[0.4em] text-gold md:text-xs"
          >
            Expect more. Pay less.
          </motion.p>
          <div className="mt-3 h-[2px] w-56 overflow-hidden bg-ink-700 sm:w-72">
            <motion.div
              className="h-full origin-left bg-blood"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2, ease: [0.65, 0, 0.35, 1], delay: 0.3 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
