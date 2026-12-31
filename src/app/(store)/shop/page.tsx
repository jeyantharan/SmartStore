import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopClient } from "@/components/shop/ShopClient";
import { ShopSkeleton } from "@/components/shop/ShopSkeleton";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop clothing, shoes, bags, beauty and accessories at Smart Store, Jaffna. Order on WhatsApp, delivered island-wide.",
};

export default function ShopPage() {
  return (
    <>
      <PageHeader eyebrow="The collection" title="Shop" accent="everything">
        <p className="mt-6 max-w-lg text-bone-muted">
          Filter by category, size, colour or price. Tap any product to see more, or quick-add straight to your bag.
        </p>
      </PageHeader>
      <Suspense fallback={<ShopSkeleton />}>
        <ShopClient />
      </Suspense>
    </>
  );
}
