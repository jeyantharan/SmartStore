import { CartDrawer } from "@/components/layout/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Preloader } from "@/components/layout/Preloader";
import { RouteTransition } from "@/components/layout/RouteTransition";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { CatalogProvider } from "@/components/providers/CatalogProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { StoreHydration } from "@/components/providers/StoreHydration";
import { getProducts } from "@/lib/server/catalog";

/** Storefront chrome. The product list is cached and refreshed whenever the admin changes it. */
export default async function StoreLayout({ children }: LayoutProps<"/">) {
  const products = await getProducts();
  return (
    <CatalogProvider products={products}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-blood focus:px-5 focus:py-3 focus:text-snow"
      >
        Skip to content
      </a>
      <StoreHydration />
      <SmoothScroll />
      <Preloader />
      <Navbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <RouteTransition />
      <CustomCursor />
    </CatalogProvider>
  );
}
