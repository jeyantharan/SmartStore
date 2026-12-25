import type { Metadata } from "next";
import { WishlistClient } from "@/components/shop/WishlistClient";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };

export default function WishlistPage() {
  return (
    <>
      <PageHeader eyebrow="Saved for later" title="Your" accent="favourites" />
      <div className="mx-auto max-w-7xl px-6">
        <WishlistClient />
      </div>
    </>
  );
}
