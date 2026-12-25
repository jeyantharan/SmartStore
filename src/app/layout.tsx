import type { Metadata, Viewport } from "next";
import { Anton, Lora, Manrope } from "next/font/google";
import { siteConfig } from "@/config/site";
import { INTRO_KEY } from "@/lib/constants";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Preloader } from "@/components/layout/Preloader";
import { RouteTransition } from "@/components/layout/RouteTransition";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { Providers } from "@/components/providers/Providers";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { StoreHydration } from "@/components/providers/StoreHydration";
import { InlineScript } from "@/components/ui/InlineScript";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const lora = Lora({ weight: ["700"], subsets: ["latin"], variable: "--font-lora" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Smart Store Jaffna | Expect More. Pay Less.",
    template: "%s | Smart Store",
  },
  description: siteConfig.description,
  keywords: ["Smart Store", "Jaffna", "fashion", "clothing", "Sri Lanka", "online shopping", "shoes", "bags", "beauty"],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_LK",
    title: "Smart Store Jaffna | Expect More. Pay Less.",
    description: siteConfig.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

// Hides the preloader before first paint for visitors who already saw it this session.
const introScript = `try{if(sessionStorage.getItem(${JSON.stringify(INTRO_KEY)})||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('intro-seen')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${manrope.variable} ${lora.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <InlineScript html={introScript} />
      </head>
      <body className="grain flex min-h-full flex-col">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-blood focus:px-5 focus:py-3 focus:text-white"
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
        </Providers>
      </body>
    </html>
  );
}
