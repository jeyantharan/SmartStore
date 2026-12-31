# Smart Store: Jaffna fashion e-commerce

An animated storefront built with Next.js 16 (App Router, Cache Components), Tailwind CSS v4, Motion, GSAP and Lenis. Customers add items to a bag and send an enquiry on WhatsApp. There is no checkout or payment on the site. Products are stored in MongoDB and managed from an admin section at `/admin`, with photos uploaded to Cloudinary. There is no payment gateway.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev      # http://localhost:3000, admin at http://localhost:3000/admin
npm run build && npm start   # production
```

Without `MONGODB_URI` the shop still runs, showing the 26 sample products from `src/data/products.ts`.

## Environment variables

Put these in `.env.local` (never commit it; `.gitignore` already excludes it). On a host such as Vercel, add the same values in the project's environment settings.

| Variable | What it is |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `MONGODB_DB` | Database name (optional, default `smartstore`) |
| `CLOUDINARY_URL` | Cloudinary account for product photos, as shown on the dashboard: `cloudinary://<api_key>:<api_secret>@<cloud_name>`. The three separate `CLOUDINARY_*` variables also work. |
| `ADMIN_SESSION_SECRET` | Optional. Random string of 32+ characters that signs the login cookie (`openssl rand -base64 48`). If unset, a key is derived from `MONGODB_URI`. |

In MongoDB Atlas, allow your server's IP address under Network Access (or `0.0.0.0/0` for hosts with changing IPs, such as Vercel), or the connection is refused.

## Admin: adding products

1. Go to `/admin` and log in with a username and password from the **`admin` collection** in MongoDB (database `smartstore`). Each document needs `username` and `password` fields. The password can be plain text or, better, a bcrypt hash (`$2b$...`). To add an admin, add a document; to remove one, delete it. Changing a password or deleting an admin logs out their open sessions.
2. **Add product**: name, description, details, price and optional sale price, category, labels (New, Featured, Best seller, On sale), sizes, colours and photos.
3. Photos upload as soon as you pick or drop them: up to 8 per product, 5 MB each. The first is the cover and the second shows on hover. Use the arrows to reorder.
4. Save. The shop updates straight away.

The product list can show or hide a product, edit it, or delete it (its Cloudinary photos are deleted too). While the database is empty, **Import sample products** copies the 26 samples into MongoDB as a starting point.

### How the backend works

Everything runs inside the Next.js app; there is no separate server.

| Piece | File |
|---|---|
| MongoDB connection (Mongoose, reused across requests) | `src/lib/server/db.ts` |
| Product model | `src/lib/server/models/Product.ts` |
| Shop reads (cached, tagged `products`, refreshed on every admin change) | `src/lib/server/catalog.ts` |
| Admin actions: login, logout, save, delete, show/hide, import samples | `src/app/admin/actions.ts` (Server Actions) |
| Photo upload: multer reads the file, then it is streamed to Cloudinary | `src/app/api/admin/upload/route.ts`, `src/lib/server/multer.ts`, `src/lib/server/cloudinary.ts` |
| Admin login against the `admin` collection, and the cookie (HMAC-signed, httpOnly, 7 days) | `src/lib/server/adminAuth.ts`, `src/lib/server/models/Admin.ts`, `src/lib/server/token.ts`, `src/lib/server/session.ts` |
| Redirects logged-out visitors away from `/admin` | `src/proxy.ts` |
| Public JSON of published products | `GET /api/products` |

Each admin page, Server Action and upload request checks the login itself; the proxy is only the first check. Five wrong logins lock that address out for 10 minutes.

## Things to replace before launch

| What | Where |
|---|---|
| Email, opening hours, TikTok link, domain (WhatsApp, phone, address, Facebook and Instagram are already real) | `src/config/site.ts` |
| Products and photos | the admin at `/admin` |
| Category names, blurbs and photos | `src/data/categories.ts` |
| Sale end date for the countdown | `saleEndsAt` in `src/config/site.ts` |
| Delivery fees and free-delivery threshold | `delivery` in `src/config/site.ts` |

The sample product photos are **Unsplash placeholders**. Some show other brands' logos, so replace them with Smart Store's own photos from the admin.

## Logo

The logo is recreated as vector paths in `src/lib/logo.ts`. The original file is kept at `public/brand/smart-store-logo-original.jpg`.

- `src/components/ui/LogoMark.tsx`: the animated SVG mark (the bag lifts and the handle swings on hover; it builds itself on the intro screen)
- `src/components/ui/Logo.tsx`: the mark with the gold "Smart Store" wordmark (Lora Bold) and tagline
- `public/brand/smart-store-mark.svg`: standalone vector for print and social media
- `src/app/icon.svg`, `favicon.ico`, `apple-icon.png`, `opengraph-image.tsx`: the browser tab icon, iPhone home-screen icon and link-preview image

## How enquiries work

1. The bag (cart) and wishlist are saved in the browser (`localStorage`, via Zustand).
2. **Enquire on WhatsApp** (bag page, cart drawer, product page) builds a message with the items, sizes, colours and prices (`src/lib/whatsapp.ts`).
3. `https://wa.me/<number>?text=…` opens on the shop's WhatsApp (`whatsapp` in `src/config/site.ts`). The customer taps **Send**, and you reply in WhatsApp.

There is no checkout, payment or delivery fee on the site. `/checkout` redirects to the bag.

## Project map

```
src/app/(store)/    shop routes: /, /shop, /product/[slug], /cart, /checkout, /wishlist, /about, /contact
src/app/admin/      admin: /admin (products), /admin/products/new, /admin/products/[id], /admin/login
src/app/api/        /api/products, /api/admin/upload
src/lib/server/     database, model, Cloudinary, multer, sessions (server only)
src/components/
  admin/            ProductForm, ImageUploader, ProductActions, LoginForm
  layout/           Navbar, MobileMenu, CartDrawer, SearchOverlay, Footer, Preloader, RouteTransition
  motion/           Reveal, Stagger, SplitText, Magnetic, Marquee, Counter, Tilt, CustomCursor, ParallaxImage
  home/             Hero, TickerBands, CategoryScroller (GSAP pin), FeaturedGrid, SaleBanner, BestSellers, WhyUs, Community
  shop/ product/ cart/ ui/
src/store/          cart, wishlist, ui (Zustand)
src/lib/            whatsapp, pricing, format, shopFilters, flyToCart, gsap
```

## Notes

- **Light and dark mode.** Dark is the default. The sun/moon button in the navbar, the admin header and the admin login switches themes, and the choice is saved in the browser (`localStorage` key `ss-theme`). Theme colours live in `src/app/globals.css`: `html.light` overrides the same tokens (`ink`, `bone`, `white`, `gold`). Use `text-snow` / `bg-snow` for white that must stay white in both modes (text on red or on photos), and `text-coal` for dark text on yellow.

- Animations respect the OS **Reduce motion** setting. When it is on, the preloader, smooth scrolling, the GSAP scroll scenes and the custom cursor are turned off. To see the full effects, turn it off in macOS: System Settings → Accessibility → Display → Reduce motion.
- Cache Components is enabled. Code that reads URL data (`usePathname`, `useSearchParams`, `params`) sits inside `<Suspense>`. See `node_modules/next/dist/docs/` for this Next.js version's rules.
