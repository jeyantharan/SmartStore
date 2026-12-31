import { siteConfig } from "@/config/site";
import { BestSellers } from "@/components/home/BestSellers";
import { CategoryScroller } from "@/components/home/CategoryScroller";
import { Community } from "@/components/home/Community";
import { FeaturedGrid } from "@/components/home/FeaturedGrid";
import { Hero } from "@/components/home/Hero";
import { SaleBanner } from "@/components/home/SaleBanner";
import { TickerBands } from "@/components/home/TickerBands";
import { WhyUs } from "@/components/home/WhyUs";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.address.line1,
    addressRegion: siteConfig.address.city,
    addressCountry: "LK",
  },
  sameAs: [siteConfig.socials.facebook, siteConfig.socials.instagram],
  currenciesAccepted: "LKR",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <TickerBands />
      <CategoryScroller />
      <FeaturedGrid />
      <SaleBanner />
      <BestSellers />
      <WhyUs />
      <Community />
    </>
  );
}
