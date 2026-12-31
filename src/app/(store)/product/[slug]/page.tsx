import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { getCategory } from "@/data/categories";
import { relatedProducts } from "@/data/products";
import { getProductBySlug, getProducts } from "@/lib/server/catalog";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ProductView } from "@/components/product/ProductView";
import { ProductCard } from "@/components/shop/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Products added later render on first visit and are then cached (ISR).
const PLACEHOLDER = "__no-products__";

export async function generateStaticParams() {
  const products = await getProducts();
  // Cache Components needs at least one param, even when the catalogue is empty.
  return products.length ? products.map((p) => ({ slug: p.slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.description,
    openGraph: { title: product.name, description: product.description, images: [{ url: product.images[0] }] },
  };
}

export default function ProductPage({ params }: PageProps<"/product/[slug]">) {
  // params is read inside <Suspense> so client navigations can reuse one shared App Shell.
  return (
    <div className="mx-auto max-w-7xl px-6 pt-28">
      <Suspense fallback={<ProductSkeleton />}>
        <ProductContent params={params} />
      </Suspense>
    </div>
  );
}

function ProductSkeleton() {
  return (
    <div aria-hidden>
      <div className="mb-8 h-4 w-64 animate-pulse rounded bg-ink-800" />
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="aspect-[4/5] animate-pulse rounded-[2rem] bg-ink-800" />
        <div className="space-y-5">
          <div className="h-4 w-24 animate-pulse rounded bg-ink-800" />
          <div className="h-16 w-4/5 animate-pulse rounded-xl bg-ink-800" />
          <div className="h-8 w-40 animate-pulse rounded bg-ink-800" />
          <div className="h-24 w-full animate-pulse rounded-xl bg-ink-800" />
          <div className="h-12 w-full animate-pulse rounded-full bg-ink-800" />
        </div>
      </div>
    </div>
  );
}

async function ProductContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = slug === PLACEHOLDER ? undefined : await getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = relatedProducts(await getProducts(), product, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: product.description,
    category: category?.name,
    brand: { "@type": "Brand", name: siteConfig.name },
    aggregateRating: { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviews },
    offers: {
      "@type": "Offer",
      priceCurrency: "LKR",
      price: product.salePrice ?? product.price,
      availability: "https://schema.org/InStock",
      url: `${siteConfig.url}/product/${product.slug}`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-xs uppercase tracking-widest text-bone-muted">
        <Link href="/" className="hover:text-white">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/shop" className="hover:text-white">Shop</Link>
        {category && (
          <>
            <ChevronRight className="h-3 w-3" />
            <Link href={`/shop?category=${category.slug}`} className="hover:text-white">{category.name}</Link>
          </>
        )}
        <ChevronRight className="h-3 w-3" />
        <span className="text-white">{product.name}</span>
      </nav>

      <ProductView product={product} />

      <section className="mt-32">
        <SectionHeading eyebrow="Complete the look" title="You may" accent="also like" />
        <Stagger className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 lg:gap-x-6">
          {related.map((p) => (
            <StaggerItem key={p.id}>
              <ProductCard product={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </>
  );
}
