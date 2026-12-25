"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Lenis smooth scrolling, synced with GSAP ScrollTrigger. Off for reduced-motion users. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Lock background scrolling while the cart drawer or search is open.
    const sync = () => {
      const locked = useCart.getState().isOpen || useUI.getState().searchOpen;
      if (locked) lenis.stop();
      else lenis.start();
    };
    const unsubCart = useCart.subscribe(sync);
    const unsubUI = useUI.subscribe(sync);

    return () => {
      unsubCart();
      unsubUI();
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  return null;
}
