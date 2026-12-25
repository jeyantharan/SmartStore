"use client";

import { AnimatePresence, motion } from "motion/react";
import { useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  const id = window.setInterval(cb, 1000);
  return () => window.clearInterval(id);
};
const getNow = () => Math.floor(Date.now() / 1000);
const getServerNow = () => null;

function Digit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative grid h-20 w-16 place-items-center overflow-hidden rounded-xl bg-ink font-display text-5xl text-white shadow-[inset_0_-2px_0_rgba(255,255,255,.06)] sm:h-24 sm:w-20 sm:text-6xl">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: "-100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="col-start-1 row-start-1"
          >
            {value}
          </motion.span>
        </AnimatePresence>
        <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/5" />
      </div>
      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/80">{label}</span>
    </div>
  );
}

export function Countdown({ endsAt }: { endsAt: string }) {
  const now = useSyncExternalStore(subscribe, getNow, getServerNow);
  const end = Math.floor(new Date(endsAt).getTime() / 1000);
  const left = now === null ? null : Math.max(0, end - now);

  const parts =
    left === null
      ? ["--", "--", "--", "--"]
      : [
          Math.floor(left / 86400),
          Math.floor((left % 86400) / 3600),
          Math.floor((left % 3600) / 60),
          left % 60,
        ].map((n) => String(n).padStart(2, "0"));

  return (
    <div className="flex gap-3" role="timer" aria-label="Time left in sale">
      {["Days", "Hours", "Mins", "Secs"].map((label, i) => (
        <Digit key={label} value={parts[i]} label={label} />
      ))}
    </div>
  );
}
