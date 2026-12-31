import type { Metadata, Viewport } from "next";
import { Anton, Lora, Manrope } from "next/font/google";
import { siteConfig } from "@/config/site";
import { INTRO_KEY, THEME_COLORS, THEME_KEY } from "@/lib/constants";
import { Providers } from "@/components/providers/Providers";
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
  themeColor: THEME_COLORS.dark,
  colorScheme: "dark",
};

// Hides the preloader before first paint for visitors who already saw it this session.
const introScript = `try{if(sessionStorage.getItem(${JSON.stringify(INTRO_KEY)})||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('intro-seen')}catch(e){}`;

// Applies the saved light/dark choice before first paint, so the page never flashes the wrong theme.
const themeScript = `try{if(localStorage.getItem(${JSON.stringify(THEME_KEY)})==='light'){document.documentElement.classList.add('light');var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',${JSON.stringify(THEME_COLORS.light)})}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${manrope.variable} ${lora.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <InlineScript html={themeScript} />
        <InlineScript html={introScript} />
      </head>
      <body className="grain flex min-h-full flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
