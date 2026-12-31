"use client";

import { Heart, Menu, Search, ShoppingBag } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { navLinks } from "@/config/site";
import { cartCount, useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { useWishlist } from "@/store/wishlist";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

function isActive(href: string, pathname: string | null, category: string | null) {
  if (!pathname) return false;
  const [path, query] = href.split("?");
  if (query) {
    const cat = new URLSearchParams(query).get("category");
    return pathname === path && category === cat;
  }
  if (path === "/shop") return pathname === "/shop" && !category;
  return pathname === path;
}

function LinksView({ pathname, category }: { pathname: string | null; category: string | null }) {
  return (
    <ul className="hidden items-center gap-1 lg:flex">
      {navLinks.map((l) => {
        const active = isActive(l.href, pathname, category);
        return (
          <li key={l.href}>
            <Link
              href={l.href}
              className={cn(
                "group relative px-3 py-2 text-[13px] font-semibold uppercase tracking-widest transition-colors",
                active ? "text-white" : "text-bone-muted hover:text-white",
              )}
            >
              {l.label}
              <span
                className={cn(
                  "absolute inset-x-3 -bottom-0.5 h-[2px] origin-left bg-blood transition-transform duration-500 ease-out-expo",
                  active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                )}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ActiveLinks() {
  const pathname = usePathname();
  const params = useSearchParams();
  return <LinksView pathname={pathname} category={params.get("category")} />;
}

function CountBadge({ count, pulse }: { count: number; pulse?: number }) {
  if (count <= 0) return null;
  return (
    <motion.span
      key={pulse}
      initial={{ scale: pulse ? 1.9 : 0.5 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 500, damping: 14 }}
      className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-blood px-1 text-[10px] font-bold text-snow"
    >
      {count}
    </motion.span>
  );
}

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const items = useCart((s) => s.items);
  const pulse = useCart((s) => s.addedPulse);
  const openCart = useCart((s) => s.open);
  const wishCount = useWishlist((s) => s.ids.length);
  const setSearchOpen = useUI((s) => s.setSearchOpen);
  const count = cartCount(items);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240);
    setScrolled(y > 40);
  });

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3"
        animate={{ y: hidden && !menuOpen ? "-120%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav
          aria-label="Main"
          className={cn(
            "mx-auto flex h-[4.5rem] items-center justify-between rounded-full px-4 transition-[max-width,background-color,border-color,box-shadow] duration-500 ease-out-expo md:px-6",
            scrolled
              ? "max-w-6xl border border-white/10 bg-ink/75 shadow-[0_10px_40px_-15px_rgba(225,6,0,.35)] backdrop-blur-xl"
              : "max-w-7xl border border-transparent bg-transparent",
          )}
        >
          <Logo tagline />

          <Suspense fallback={<LinksView pathname={null} category={null} />}>
            <ActiveLinks />
          </Suspense>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="grid h-10 w-10 place-items-center rounded-full text-bone transition-colors hover:bg-white/5 hover:text-blood"
            >
              <Search className="h-5 w-5" />
            </button>
            <ThemeToggle />
            <Link
              href="/wishlist"
              aria-label={`Wishlist (${wishCount} items)`}
              className="relative hidden h-10 w-10 place-items-center rounded-full text-bone transition-colors hover:bg-white/5 hover:text-blood sm:grid"
            >
              <Heart className="h-5 w-5" />
              <CountBadge count={wishCount} />
            </Link>
            <motion.button
              type="button"
              data-cart-target
              onClick={openCart}
              aria-label={`Open cart (${count} items)`}
              key={`cart-${pulse}`}
              animate={pulse ? { rotate: [0, -14, 12, -8, 0] } : undefined}
              transition={{ duration: 0.6, delay: 0.75 }}
              className="relative grid h-10 w-10 place-items-center rounded-full text-bone transition-colors hover:bg-white/5 hover:text-blood"
            >
              <ShoppingBag className="h-5 w-5" />
              <CountBadge count={count} pulse={pulse} />
            </motion.button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="grid h-10 w-10 place-items-center rounded-full text-bone transition-colors hover:bg-white/5 hover:text-blood lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
