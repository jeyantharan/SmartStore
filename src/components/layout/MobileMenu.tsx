"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect } from "react";
import { navLinks, siteConfig } from "@/config/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Logo } from "@/components/ui/Logo";

const EASE = [0.76, 0, 0.24, 1] as const;

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, onClose]);

  const links = [...navLinks, { href: "/wishlist", label: "Wishlist" }, { href: "/cart", label: "Cart" }];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-ink"
          initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
          animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
          exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] red-glow opacity-60" />
          <div className="relative flex h-[76px] items-center justify-between px-7">
            <Logo onClick={onClose} />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-blood hover:bg-blood hover:text-snow"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="relative flex flex-1 flex-col justify-center px-7">
            <ul className="space-y-1">
              {links.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "110%", transition: { duration: 0.3 } }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.05 }}
                  >
                    <Link
                      href={l.href}
                      onClick={onClose}
                      className="group flex items-baseline gap-4 py-1 font-display text-5xl uppercase leading-none transition-colors hover:text-blood sm:text-6xl"
                    >
                      <span className="font-sans text-xs font-bold text-blood">0{i + 1}</span>
                      <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-3">
                        {l.label}
                      </span>
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </nav>

          <motion.div
            className="relative flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-7 py-6 text-sm text-bone-muted"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.6 }}
          >
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phone}</a>
            <div className="flex gap-3">
              <a href={siteConfig.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-blood">
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a href={siteConfig.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-blood">
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="hover:text-blood">
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
