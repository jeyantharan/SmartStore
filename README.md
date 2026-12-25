# Smart Store: Jaffna fashion e-commerce

An animated storefront built with Next.js 16 (App Router, Cache Components), Tailwind CSS v4, Motion, GSAP and Lenis. Customers fill a cart and checkout form, and the order opens in WhatsApp, ready to send. There is no backend and no payment gateway.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Things to replace before launch

| What | Where |
|---|---|
| WhatsApp number, phone, email, address, hours, social links, domain | `src/config/site.ts` |
| Products (names, prices, sizes, colours, photos) | `src/data/products.ts` |
| Category names, blurbs and photos | `src/data/categories.ts` |
| Sale end date for the countdown | `saleEndsAt` in `src/config/site.ts` |
| Delivery fees and free-delivery threshold | `delivery` in `src/config/site.ts` |

The product photos are **Unsplash placeholders**. Some show other brands' logos, so replace them with Smart Store's own photos. Put the files in `public/products/` and use paths like `/products/scarlet-dress-1.jpg` in `products.ts`.

## Logo

The logo is recreated as vector paths in `src/lib/logo.ts`. The original file is kept at `public/brand/smart-store-logo-original.jpg`.

- `src/components/ui/LogoMark.tsx`: the animated SVG mark (the bag lifts and the handle swings on hover; it builds itself on the intro screen)
- `src/components/ui/Logo.tsx`: the mark with the gold "Smart Store" wordmark (Lora Bold) and tagline
- `public/brand/smart-store-mark.svg`: standalone vector for print and social media
- `src/app/icon.svg`, `favicon.ico`, `apple-icon.png`, `opengraph-image.tsx`: the browser tab icon, iPhone home-screen icon and link-preview image

## How ordering works

1. Cart and wishlist are saved in the browser (`localStorage`, via Zustand).
2. Checkout validates the form, then `src/lib/whatsapp.ts` builds the order message (order ID, items, totals, customer details).
3. `https://wa.me/<number>?text=…` opens. The customer taps **Send**, and you confirm the order in WhatsApp.

## Project map

```
src/app/            routes: /, /shop, /product/[slug], /cart, /checkout, /wishlist, /about, /contact
src/components/
  layout/           Navbar, MobileMenu, CartDrawer, SearchOverlay, Footer, Preloader, RouteTransition
  motion/           Reveal, Stagger, SplitText, Magnetic, Marquee, Counter, Tilt, CustomCursor, ParallaxImage
  home/             Hero, TickerBands, CategoryScroller (GSAP pin), FeaturedGrid, SaleBanner, BestSellers, WhyUs, Community
  shop/ product/ cart/ ui/
src/store/          cart, wishlist, ui (Zustand)
src/lib/            whatsapp, pricing, format, shopFilters, flyToCart, gsap
```

## Notes

- Animations respect the OS **Reduce motion** setting. When it is on, the preloader, smooth scrolling, the GSAP scroll scenes and the custom cursor are turned off. To see the full effects, turn it off in macOS: System Settings → Accessibility → Display → Reduce motion.
- Cache Components is enabled. Code that reads URL data (`usePathname`, `useSearchParams`, `params`) sits inside `<Suspense>`. See `node_modules/next/dist/docs/` for this Next.js version's rules.
